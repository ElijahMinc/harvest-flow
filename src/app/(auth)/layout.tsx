import { Logo } from '@/components/Logo'

function layout({ children }: React.PropsWithChildren) {
  return (
    <div className="align-center flex h-screen items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-5">
        <Logo />
        {children}
      </div>
    </div>
  )
}

export default layout
