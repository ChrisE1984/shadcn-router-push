interface AboutLayoutProps{
    children: React.ReactNode;
}

const Aboutlayout = ({children}: AboutLayoutProps) => {
  return (
    <main className="p-8">
        <h1 className="mb-6 text-3xl font-bold">What We Do!</h1>
        {children}</main>
  )
}

export default Aboutlayout