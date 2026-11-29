/** CEFR guidance is approximate and affects recommended paths only, never blocks exploration. */
export type Cefr = "A2" | "B1" | "B2" | "C1";
const grammar:Record<string,Cefr>={
  verbs:"A2",inversion:"A2",tense:"A2",separable:"A2",omdat:"A2",dat:"A2",als:"A2",
  indirect:"B1",of:"B1",relative:"B1",toen:"B1",wanneer:"B1",voordat:"B1",nadat:"B1",
  terwijl:"B1",tot:"B1",zodra:"B1",hoewel:"B1",connectors:"B2",exceptions:"B2",daar:"C1",
};
export const inferredCefr=(collection:string,category:string):Cefr=>{
  if(collection==="grammar")return grammar[category]??"B1";
  if(collection==="workplace")return "B1";
  if(collection==="dutchnova_1")return ["market","home","travel","food"].includes(category)?"A2":"B1";
  return "A2";
};
export const grammarStages=[
 {stage:1,cefr:"A2",name:"Build Dutch sentences",description:"The finite verb, past tense, separable verbs, and everyday reasons.",topics:["verbs","inversion","tense","separable","omdat","dat","als"]},
 {stage:2,cefr:"A2 → B1",name:"Understand and respond",description:"Questions inside sentences, relative clauses, and past-time comparisons.",topics:["indirect","of","relative","toen","wanneer"]},
 {stage:3,cefr:"B1",name:"Connect your ideas",description:"Before, after, while, until, although and as soon as.",topics:["voordat","nadat","terwijl","tot","zodra","hoewel"]},
 {stage:4,cefr:"B2",name:"Express precise conditions",description:"More complex connectors, concessions and exceptions.",topics:["connectors","exceptions"]},
 {stage:5,cefr:"C1 · optional",name:"Formal language for recognition",description:"Mostly written expressions. Useful to recognise, not essential for everyday speaking.",topics:["daar"]},
] as const;
