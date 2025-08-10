export function Container({children,className=""}:{children:React.ReactNode,className?:string}){
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}
export function Button({children,variant='solid',...props}:{children:React.ReactNode,variant?:'solid'|'outline'|'ghost'} & React.ButtonHTMLAttributes<HTMLButtonElement>){
  const base='rounded-2xl px-4 py-2 text-sm transition focus:outline-none focus:ring-2 focus:ring-indigo-400';
  const style=variant==='solid'?'bg-indigo-600 text-white hover:bg-indigo-700':variant==='outline'?'border border-indigo-200 text-indigo-700 hover:bg-indigo-50':'text-indigo-700 hover:bg-indigo-50';
  return <button className={`${base} ${style}`} {...props}>{children}</button>
}
