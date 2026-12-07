export function formatUtilization(value: number): string {
  return `${Math.round(value)}%`;
}

// example of how formatEnum step by step works.
// 1:"SERVICE_DUE" → "service_due"
// 2:"service_due" → "service due",  
// 3:"service due" → "S", 
// 4:"service due" → "ervice due",
// 5: "return S + ervice due → Service due"

export function formatEnum(value: string): string {
{/*1:*/}  const lower = value.toLowerCase();
{/*2:*/}  const spaced = lower.replaceAll("_", " ");
{/*3:*/}  const firstLetter = spaced.charAt(0).toUpperCase();
{/*4:*/}  const rest = spaced.slice(1);
{/*5:*/}  return firstLetter + rest;
}

export function formatHours(hours: number){
    const numberFormatted = Math.round(hours).toLocaleString();
    return `${numberFormatted.toString()} h`;
}