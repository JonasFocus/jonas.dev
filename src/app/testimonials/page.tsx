import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { TestimonialWall } from "@/components/testimonials/TestimonialWall";
import { Separator } from "@/components/ui/separator";
import { wallTestimonials } from "@/lib/testimonials";

export const metadata = {
  title: "Testimonials",
  description:
    "What business owners in Victoria and Austin, TX say about working with Jonas.",
};

export default function Page() {
  return (
    <Container className="mt-5 px-4 md:px-6 lg:px-0">
      <Reveal>
        <Heading as="h1">Testimonials</Heading>
        <SubHeading>
          Notes from business owners across Victoria, TX and Austin, TX.
        </SubHeading>
        <Separator className="my-5 mt-10" />
      </Reveal>

      <div className="mt-6">
        <TestimonialWall
          items={wallTestimonials}
          columns={2}
          speed={24}
          label="Client testimonials from Victoria and Austin, TX"
        />
      </div>
    </Container>
  );
}
