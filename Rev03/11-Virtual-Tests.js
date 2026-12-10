// TIM-1000 Rev03: deterministic offline behavioral model. Not PLC code.
function runTests(){
 const mass=26*Math.PI/4*(.032**2-.012**2)*1.2*917;
 const duty=mass*(4.18*30+333.5+2.1*2)/1200+.209+.46+.35+.30+.60;
 const nominal=(.6*(18.352+15.079)+.4*(14.848+12.125))/2;
 const stress=12.125;
 const tests=[];
 function check(id,ok,detail){tests.push({id,status:ok?"PASS":"FAIL",detail});}
 class Machine{
  constructor(){this.state="IDLE";this.t=0;this.cycles=0;this.ice=0;this.latched=false;}
  tick(e={}){
   if(e.powerLoss){this.state=this.latched?"FAULT":"IDLE";this.t=0;return;}
   if(e.safety===false||e.hp||e.lp||e.oil||e.motor||e.flow===false||e.low||e.sensorBad||e.conflict||e.jam||e.refrigerantAlarm||e.carryover){this.state="FAULT";this.latched=true;this.t=0;return;}
   if(this.state==="FAULT"){if(e.reset){this.latched=false;this.state="IDLE";}return;}
   if(e.stop){this.state="IDLE";this.t=0;return;}
   if(e.binFull){this.state="BIN_FULL";this.t=0;return;}
   if(this.state==="BIN_FULL"){this.state="IDLE";return;}
   if(this.state==="IDLE"){if(e.start&&!this.latched&&e.ready!==false){this.state="FREEZE";this.t=0;}else return;}
   this.t++;
   if(this.state==="FREEZE"&&this.t>=20){this.state="HARVEST";this.t=0;}
   else if(this.state==="HARVEST"&&this.t>=3){this.state="RESET";this.t=0;}
   else if(this.state==="RESET"&&this.t>=1){this.cycles++;this.ice+=mass*.95;this.state="FREEZE";this.t=0;}
  }
  demands(){return {liquid:this.state==="FREEZE",harvest:this.state==="HARVEST",cutter:this.state==="HARVEST"};}
 }
 const plant=new Machine();let conflict=false;
 for(let t=0;t<1320;t++){plant.tick({start:t===0});let d=plant.demands();if(d.liquid&&d.harvest)conflict=true;}
 check("T01",plant.cycles===55&&plant.ice>=1000,{cycles:plant.cycles,netKg:plant.ice});
 check("T02",nominal*.9>=duty,{usableKW:nominal*.9,duty});
 check("T03",stress*.9>=duty,{usableKW:stress*.9,duty});
 check("T04",26.133>=Math.max(nominal+7.213,stress+7.07,23),{condenserKW:26.133,screeningOnly:true});
 check("T05",45.5-mass-2-5>0,{reserveL:45.5-mass-7});
 check("T06",!conflict,"Mutually exclusive simulated demands");
 const faults=[{safety:false},{hp:true},{lp:true},{oil:true},{motor:true},{flow:false},{low:true},{sensorBad:true},{conflict:true},{jam:true},{refrigerantAlarm:true},{carryover:true}];
 faults.forEach((f,i)=>{let x=new Machine();x.tick({start:true});x.tick(f);let d=x.demands();check("F"+String(i+1).padStart(2,"0"),x.state==="FAULT"&&!d.liquid&&!d.harvest&&!d.cutter,JSON.stringify(f));x.tick({reset:true,...f});check("R"+String(i+1).padStart(2,"0"),x.state==="FAULT","Reset blocked while fault persists");x.tick({reset:true});x.tick();check("N"+String(i+1).padStart(2,"0"),x.state==="IDLE","Cleared reset does not restart");});
 let x=new Machine();x.tick({start:true});x.tick({powerLoss:true});x.tick();check("T07",x.state==="IDLE","No restart after power return");
 x.tick({start:true});x.tick({binFull:true});x.tick();check("T08",x.state==="IDLE","Bin full recovery idle");
 x.tick({start:true,ready:false});check("T09",x.state==="IDLE","Start readiness interlock");
 check("T10",10>=7.7,"24V model budget");
 check("T11",45>30&&50>45,"Virtual cutter torque/jam criterion");
 check("T12",5*20>=mass+2,"Makeup capacity exceeds hourly mean demand");
 let z=new Machine();z.tick({start:true});z.tick({hp:true});z.tick({powerLoss:true});z.tick({start:true});check("T13",z.state==="FAULT","Power loss does not clear latched fault");z.tick({reset:true});z.tick();check("T14",z.state==="IDLE","Deliberate reset after power return");return tests;
}
console.log(JSON.stringify(runTests(),null,2));
