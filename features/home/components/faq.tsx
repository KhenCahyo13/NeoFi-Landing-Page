import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { faqs } from '../data';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

const Faq = () => (
    <ContentLayout className="py-8 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
            <div className="flex flex-col items-center gap-y-2">
                <Badge variant="outline" className="text-primary mb-2">
                    FAQ
                </Badge>
                <h2 className="text-3xl font-semibold font-mono text-center">
                    Get Answers to Common Questions
                </h2>
                <p className="text-muted-foreground text-center leading-relaxed md:max-w-lg">
                    From basics to advanced topics, find everything you need to
                    know right here. Let us help you simplify the process and
                    find the clarity you&apos;re looking
                </p>
            </div>
            <Accordion
                collapsible
                type="single"
                className="flex flex-col items-center gap-y-4"
            >
                {faqs.map((faq) => (
                    <AccordionItem
                        key={faq.question}
                        value={faq.question}
                        className="w-full border px-4 rounded-md md:max-w-lg lg:max-w-2xl"
                    >
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    </ContentLayout>
);

export default Faq;
