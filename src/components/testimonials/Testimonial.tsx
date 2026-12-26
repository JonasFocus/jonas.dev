"use client";

import { Mailbox } from "lucide-react";

import { TestimonialWall } from "@/components/testimonials/TestimonialWall";
import { wallTestimonials } from "@/lib/testimonials";

import { Container } from "../common/Container";
import { Heading } from "../common/Heading";
import { Reveal } from "../common/Reveal";

const Testimonial = () => {
  return (
    <Reveal delay={0.1}>
      <Container className="mb-5">
        <section className="space-y-6">
          <Heading as="h2" Icon={<Mailbox />}>
            Testimonials
          </Heading>

          <TestimonialWall
            items={wallTestimonials}
            columns={2}
            speed={24}
            label="Client testimonials from Victoria and Austin, TX"
          />
        </section>
      </Container>
    </Reveal>
  );
};

export { Testimonial };
