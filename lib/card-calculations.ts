export type LedgerTransaction={type:"credit"|"debit";amountCents:number;date:string};
export const currentSpending=(items:LedgerTransaction[],paidCents=0)=>Math.max(items.filter(x=>x.type==="credit").reduce((n,x)=>n+x.amountCents,0)-paidCents,0);
export const reserved=(items:LedgerTransaction[])=>items.filter(x=>x.type==="debit").reduce((n,x)=>n+x.amountCents,0);
export const availableCredit=(limitCents:number,items:LedgerTransaction[],paidCents=0)=>limitCents-currentSpending(items,paidCents);
export const stillToReserve=(items:LedgerTransaction[],paidCents=0)=>Math.max(currentSpending(items,paidCents)-reserved(items),0);
export function statementKey(date:string,cutoffDay:number){const d=new Date(date+"T12:00:00Z"),year=d.getUTCFullYear(),month=d.getUTCMonth();return d.getUTCDate()<=cutoffDay?`${year}-${String(month+1).padStart(2,"0")}`:month===11?`${year+1}-01`:`${year}-${String(month+2).padStart(2,"0")}`}
export const monthlyUsage=(items:LedgerTransaction[],month:string)=>items.filter(x=>x.type==="credit"&&x.date.startsWith(month)).reduce((n,x)=>n+x.amountCents,0);
