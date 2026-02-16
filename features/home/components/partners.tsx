import Image from 'next/image';

const Partners = () => (
    <div className="py-8 bg-neutral-900/70 w-full flex flex-col gap-y-8 md:py-8">
        <h2 className="text-center text-muted-foreground font-semibold">
            Satisfied Partners
        </h2>
        <div className="flex flex-col items-center justify-center gap-y-8 md:flex-wrap md:flex-row md:gap-x-16">
            {Array.from({ length: 5 }).map((_, index) => (
                <Image
                    key={index}
                    src={`/assets/partners/partner-${index + 1}.png`}
                    alt={`Partner ${index + 1}`}
                    width={120}
                    height={40}
                />
            ))}
        </div>
    </div>
);

export default Partners;
