export const scenes = [
["001","The Invisible Workforce","Monday · 08:42 · Your office","Your employees are already using AI. Nobody asked permission. Nobody knows where company data goes. But the work is getting done faster.","They're solving problems. Find out which ones.","First establish what data is leaving the company.",[
["Ban every AI tool.","Employees return to manual work. Some continue using AI privately.",0,-12,-12],
["Give everyone an AI subscription.","Adoption accelerates, but duplicated subscriptions and uncontrolled data use remain.",-15,12,-5],
["Discover actual usage and establish safe boundaries.","You identify valuable use cases and introduce proportionate controls.",-5,-5,12]]],
["014","The Automation Trap","Tuesday · 10:15 · Operations","Your operations manager wants to automate a weekly reporting process. Nobody can explain why three of its seven approval steps exist.","Why are we doing those steps at all?","Map the process before building anything.",[
["Automate the existing workflow.","The same unnecessary approvals now happen faster.",-18,8,-5],
["Remove unnecessary steps, then automate selectively.","The simplified workflow needs less software and fewer approvals.",-5,18,8],
["Keep the process manual.","You avoid implementation costs, but retain the existing workload.",0,-10,0]]],
["023","The Data Dungeon","Wednesday · 14:30 · Finance","Three spreadsheets show three different revenue figures. Your new AI assistant confidently produces a fourth.","We need one number we can actually use.","And we need to know where it comes from.",[
["Buy an enterprise AI analytics platform.","The platform inherits contradictory source data.",-22,-8,-10],
["Establish authoritative sources and data ownership.","Reporting becomes more reliable. The foundation is ready for future automation.",-8,-6,15],
["Use a human-verified spreadsheet for now.","A limited, inexpensive solution restores confidence while postponing integration.",-2,4,5]]],
["037","The Expensive Promise","Thursday · 11:00 · Boardroom","A vendor promises to transform your entire business. The presentation looks impressive. The proposal contains no measurable baseline.","Can we try it on one real problem?","What would success look like in numbers?",[
["Sign the transformation contract.","You commit substantial resources before establishing measurable value.",-30,-10,-5],
["Commission a bounded, measurable pilot.","You gain evidence before deciding whether to scale.",-10,8,10],
["Reject the proposal and measure internal costs.","You preserve capital and establish a baseline for a later decision.",0,-5,5]]],
["048","The Human Factor","Friday · 09:20 · Team meeting","Your best employees are worried. They believe the automation programme is designed to replace them. One has already started looking for another job.","Ask them what they hate doing every day.","Explain what changes, what stays and who is accountable.",[
["Mandate adoption immediately.","Usage increases, but cooperation and retention deteriorate.",0,8,-25],
["Design the first improvements with employees.","The team identifies practical opportunities and participates in the change.",-5,8,18],
["Pause the rollout and resolve legitimate concerns.","Delivery slows, but you protect relationships and clarify the purpose.",0,-10,12]]],
["062","The Perfect System","Week 3 · 16:45 · Product review","The project has grown from one useful feature into a complete platform. The team has spent weeks discussing architecture. Nothing is in use.","Ship something useful.","With a clear boundary and a way to verify it.",[
["Finish the entire platform before release.","Scope expands and value remains delayed.",-20,-20,-5],
["Release one safe, tested workflow.","Real usage reveals which improvements actually matter.",-8,20,10],
["Cancel the oversized project and retain useful work.","You stop further spending but must rebuild confidence in delivery.",0,5,-5]]],
["081","The Digital Debt","Month 2 · 07:55 · System alert","An automation has stopped working. The person who built it has left. Nobody owns the integration or understands its dependencies.","Restore the useful part first.","Then make sure somebody owns it.",[
["Buy another tool to replace it.","You restore some functionality but introduce another dependency.",-15,5,-8],
["Assign ownership, document and simplify.","Maintenance becomes predictable and the team can recover from failures.",-8,-5,15],
["Retire the automation if its value no longer justifies it.","You remove maintenance overhead and accept a limited manual workload.",5,-5,5]]],
["097","The Cost of Waiting","Month 3 · 17:30 · Your office","Your competitors are experimenting. Your customers expect faster service. You have limited resources and must decide what comes next.","Pick the next useful problem.","Compare the cost of action with the cost of doing nothing.",[
["Launch a company-wide AI programme.","You move aggressively, accepting substantial execution risk.",-25,-15,-5],
["Prioritise the next opportunity using measured value.","You build a repeatable improvement process rather than chasing technology.",-5,15,10],
["Deliberately defer low-value investments.","You protect resources and schedule a review when conditions change.",8,-5,5]]]
];
export const initial = [75,65,65];
export const resources = ["Money","Time","Trust"];
export function scoresFor(history) {
  return history.reduce((scores,choice,index)=>scores.map((v,i)=>Math.max(0,Math.min(100,v+scenes[index][6][choice][i+2]))),[...initial]);
}
export function ending(scores) {
  if(Math.min(...scores)<20)return ["The Fragile Business","One of your critical resources is dangerously depleted. Stabilise the business before committing to another major initiative."];
  if(Math.min(...scores)>=60)return ["The Adaptive Business","You have preserved the foundations of a sustainable business while exploring practical improvements. Keep measuring, learning and adapting."];
  if(scores[0]<35)return ["The Expensive Transformation","Your transformation has consumed substantial financial capacity. Establish measurable returns before investing further."];
  if(scores[2]<40)return ["The Disconnected Company","Your technology decisions have weakened human relationships. Rebuild trust before accelerating change."];
  return ["The Unfinished Business","You have made progress, but important trade-offs remain unresolved. Identify your weakest resource before choosing the next project."];
}
export function validHistory(value) {
  return Array.isArray(value)&&value.length<=scenes.length&&value.every(v=>Number.isInteger(v)&&v>=0&&v<3);
}
