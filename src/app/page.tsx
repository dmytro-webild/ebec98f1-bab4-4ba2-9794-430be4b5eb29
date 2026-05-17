"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="noise"
        cardStyle="outline"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="LocalService"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Trusted Local Service, Fast Results"
      description="Get a free quote in minutes. We serve your area with 24/7 support and guaranteed satisfaction."
      testimonials={[
        {
          name: "Sarah J.",
          handle: "@localhome",
          testimonial: "The fastest service I've ever had!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/employee-working-with-trendy-clothes_482257-78860.jpg",
        },
        {
          name: "Mark D.",
          handle: "@bizowner",
          testimonial: "Extremely professional and efficient.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-man-using-computer-laptop-home-smiling-confident-pointing-with-fingers-different-directions-copy-space-advertisement_839833-25307.jpg",
        },
        {
          name: "Emily P.",
          handle: "@localmom",
          testimonial: "Trustworthy and quick to reply.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-couple-taking-selfie-toegther_23-2148214638.jpg",
        },
        {
          name: "John R.",
          handle: "@localpro",
          testimonial: "Great work at a fair price.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-car-mechanic-auto-repair-shop-looking-camera_637285-7794.jpg",
        },
        {
          name: "Lisa K.",
          handle: "@happyhome",
          testimonial: "Top-notch experience from start to finish.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/builder-man-wearing-construction-uniform-security-helmet-holding-wrench-hammer-hands-with-smile-face-looking-confident-standing-isolated-orange-wall_141793-14010.jpg",
        },
      ]}
      buttons={[
        {
          text: "Call Now",
          href: "tel:+15551234567",
        },
        {
          text: "Get Free Quote",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-cleaning-guy-wearing-uniform-cap-with-gloves-isolated-white-wall_141793-123098.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/man-worker-hat-isolated-green-wall_1303-20274.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-builder-man-construction-uniform-pointing-with-index-fingers-camera-smiling-confident_141793-28690.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-man-bachelor-party-laughing_23-2149275479.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-couple-outdoors_23-2149021644.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Trusted by 500+ happy clients"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="About Our Services"
      description={[
        "With years of experience serving local homeowners and businesses, we take pride in reliability.",
        "Our mission is to provide fast, transparent service that builds long-term trust.",
      ]}
      buttons={[
        {
          text: "Learn More",
          href: "#features",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "1",
          label: "Reliability",
          title: "Guaranteed Satisfaction",
          items: [
            "Fully licensed and insured",
            "Trusted local experts",
            "Background-checked staff",
          ],
        },
        {
          id: "2",
          label: "Speed",
          title: "Lightning Fast",
          items: [
            "Free quotes in minutes",
            "24/7 emergency support",
            "Same-day booking available",
          ],
        },
        {
          id: "3",
          label: "Quality",
          title: "Superior Service",
          items: [
            "Transparent upfront pricing",
            "High-quality materials used",
            "Detailed work completion",
          ],
        },
      ]}
      title="Why Choose Us"
      description="We offer reliable, fast, and high-quality services for every client."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1000+",
          title: "Jobs Completed",
          description: "Successful projects delivered.",
          imageSrc: "http://img.b2bpic.net/free-photo/delivery-icon-left-side_187299-45734.jpg",
        },
        {
          id: "m2",
          value: "4.9/5",
          title: "Customer Rating",
          description: "Highly recommended locally.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-carrying-shopping-bags_23-2148660763.jpg",
        },
        {
          id: "m3",
          value: "24/7",
          title: "Availability",
          description: "Always ready to help.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-working-call-center-office-with-headphones-computer_23-2149256101.jpg",
        },
      ]}
      title="By The Numbers"
      description="Proven results for local clients."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          role: "Homeowner",
          company: "Local Area",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-woman-praying-making-wish-with-fingers-crossed-good-luck-standing-beige-backgroun_1258-124442.jpg",
        },
        {
          id: "t2",
          name: "Mark D.",
          role: "Small Business",
          company: "Local Area",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-man-home-office_329181-20664.jpg",
        },
        {
          id: "t3",
          name: "Emily P.",
          role: "Homeowner",
          company: "Local Area",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-portrait-gorgeous-teenage-girl-with-ginger-hair-dressed-blue-checkered-shirt-looking-camera_273609-9457.jpg",
        },
        {
          id: "t4",
          name: "John R.",
          role: "Business",
          company: "Local Area",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/horizontal-shot-beautiful-confident-young-african-american-woman-dressed-stylish-purple-turtleneck-smiling-joyfully-showing-ok-gesture_344912-1015.jpg",
        },
        {
          id: "t5",
          name: "Lisa K.",
          role: "Homeowner",
          company: "Local Area",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-smiling-looking-confident-happy-standing-suit-street-leans-her_1258-193996.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "500+",
          label: "Happy Clients",
        },
        {
          value: "99%",
          label: "On-Time Arrival",
        },
        {
          value: "100%",
          label: "Satisfaction Rate",
        },
      ]}
      title="Client Feedback"
      description="What our customers are saying about us."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={false}
      names={[
        "Local Business Alliance",
        "Contractor Pro Guild",
        "Reliability Network",
        "City Approved Services",
        "Home Care Excellence",
        "Quality Service Alliance",
        "Safety First Certification",
      ]}
      title="Trusted Partners & Certifications"
      description="Recognized by industry leaders for our quality."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How quickly can you provide a quote?",
          content: "Usually within a few minutes if you provide details.",
        },
        {
          id: "f2",
          title: "Do you offer emergency services?",
          content: "Yes, we offer 24/7 support for all urgent needs.",
        },
        {
          id: "f3",
          title: "Is your service guaranteed?",
          content: "Absolutely, all work is fully guaranteed.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Answers to common inquiries about our services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Contact Us"
      title="Get A Free Quote"
      description="Need immediate assistance? Fill in the form or call us directly."
      imageSrc="http://img.b2bpic.net/free-photo/modern-office-with-nobody-present_482257-122002.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Residential",
              href: "#",
            },
            {
              label: "Commercial",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="LocalService"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
