import { FormRate } from "./form";
import { SliderRate } from "./slider";
import { Section } from "@components/ui/section";
import { Container } from "@components/ui/container";

export const RateSection = () => {
  return (
    <Section id="rate" className="relative overflow-hidden">
      {/* start content */}
      <Container className="!max-w-[1040px]">
        {/* start rate form */}
        <FormRate />

        {/* start rate slider */}
        <SliderRate />
      </Container>
    </Section>
  );
};
