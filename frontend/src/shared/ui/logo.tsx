import { Clapperboard } from 'lucide-react'
import Link from 'next/link'

export default function Logo() {
  return (
    <Link href='/' className='inline-flex items-center gap-2.5 rounded-lg'>
      <span className='grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground'>
        <Clapperboard aria-hidden='true' className='size-4.5' />
      </span>
      <span className='text-[1.375rem] leading-none font-extrabold tracking-tight text-foreground'>
        filmforge.
      </span>
    </Link>
  )
}
