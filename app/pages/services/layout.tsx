interface ServicesLayoutProps{
    children: React.ReactNode;
}

const Serviceslayout = ({children}: ServicesLayoutProps) => {
  return (
    <main className="p-8">
        <h1 className="mb-6 text-3xl font-bold">What We Do!</h1>
        {children}</main>
  )
}

export default Serviceslayout