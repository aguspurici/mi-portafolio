import Image from 'next/image';

export function Brand() {
  return (
    <>
      <Image src="/brand/AP-fondo-claro.svg" alt="" width={62} height={32} unoptimized className="w-14 sm:w-[62px] dark:hidden" />
      <Image src="/brand/AP-fondo-oscuro.svg" alt="" width={62} height={32} unoptimized className="hidden w-14 sm:w-[62px] dark:block" />
    </>
  );
}
