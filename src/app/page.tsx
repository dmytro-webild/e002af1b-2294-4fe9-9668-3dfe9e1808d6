"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Our Impact",
          id: "#metrics",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Local Business Services"
      button={{
        text: "Get a Free Quote",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "rotated-rays-static",
      }}
      title="Your Trusted Local Service Partner"
      description="Delivering reliable, high-quality solutions for your home and business needs. Get a free quote today!"
      buttons={[
        {
          text: "Get a Free Quote",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-men-work-with-laptop_23-2148921389.jpg",
          imageAlt: "local business service team smiling",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-working-together-project_23-2149286121.jpg",
          imageAlt: "happy family with local service technician",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/focused-plumber-working-assembling-pipelines-install-plumbing-system-while-building-new-house_662251-539.jpg",
          imageAlt: "clean modern home interior service",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-discussing-their-work-tablet_53876-105334.jpg",
          imageAlt: "local expert discussing project with client",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/service-maintenance-worker-repairing_23-2149176710.jpg",
          imageAlt: "mobile service vehicle local business",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-smiley-man-woman-home_23-2148899724.jpg",
          imageAlt: "successful local business project completion",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Who We Are"
      title="Committed to Local Excellence"
      description="We're a dedicated local business focused on providing exceptional service and building lasting relationships within our community. Our passion for quality and customer satisfaction drives everything we do, ensuring you always receive the best."
      subdescription="We understand the unique needs of our local community and strive to exceed expectations with every project, big or small. Trust us to deliver reliable and professional solutions that make a real difference."
      icon={Star}
      imageSrc="http://img.b2bpic.net/free-photo/mid-section-woman-holding-meringue-sugar-cubes-three-tier-serving-tray-wooden-table_23-2148028044.jpg"
      imageAlt="local business owner smiling"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Home Repair & Maintenance",
          subtitle: "Expert solutions for all household fixes.",
          category: "Residential",
          value: "Reliable",
        },
        {
          id: "f2",
          title: "Professional Installations",
          subtitle: "Seamless setup of new appliances & systems.",
          category: "Technical",
          value: "Efficient",
        },
        {
          id: "f3",
          title: "Custom Project Consultation",
          subtitle: "Tailored advice and planning for your vision.",
          category: "Planning",
          value: "Personalized",
        },
        {
          id: "f4",
          title: "Emergency Call-Outs",
          subtitle: "Rapid response for urgent service needs.",
          category: "Support",
          value: "Prompt",
        },
        {
          id: "f5",
          title: "Commercial Services",
          subtitle: "Dedicated solutions for local businesses.",
          category: "Business",
          value: "Scalable",
        },
      ]}
      title="Comprehensive Solutions for Every Need"
      description="From routine maintenance to specialized projects, our expert team is equipped to handle it all with efficiency and professionalism, ensuring your peace of mind."
      tag="Our Services"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Johnson",
          role: "Local Homeowner",
          testimonial: "The team was prompt, professional, and did an amazing job. My home repairs were handled with care and efficiency. Highly recommend their services to everyone in the area!",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-women-with-donations_23-2149196161.jpg",
          imageAlt: "happy customer woman smiling outdoors",
        },
        {
          id: "t2",
          name: "Michael Chen",
          role: "Small Business Owner",
          testimonial: "Exceptional service for our office installation. They were incredibly flexible and delivered exactly what we needed, on time and within budget. A truly reliable partner!",
          imageSrc: "http://img.b2bpic.net/free-photo/young-happy-waiter-standing-cafe-s-front-door-waving-someone_637285-6578.jpg",
          imageAlt: "smiling man with clean background",
        },
        {
          id: "t3",
          name: "Emily Rodriguez",
          role: "Community Member",
          testimonial: "I called for an emergency repair, and they arrived so quickly. Their expertise saved the day! It's comforting to know we have such a dependable local service.",
          imageSrc: "http://img.b2bpic.net/free-photo/head-shot-happy-beautiful-young-woman-posing-indoors-looking-camera-smiling_74855-10218.jpg",
          imageAlt: "young woman smiling professional",
        },
        {
          id: "t4",
          name: "David Kim",
          role: "Property Manager",
          testimonial: "Their maintenance service is top-notch. Always thorough, always professional, and they consistently go the extra mile. They've become our go-to for all property needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/wise-man-posing-studio-front-view_23-2149883492.jpg",
          imageAlt: "mature man portrait friendly smile",
        },
        {
          id: "t5",
          name: "Jessica Lee",
          role: "New Resident",
          testimonial: "As a new resident, finding a trustworthy local service was important. They exceeded my expectations with their friendly approach and high-quality work. Fantastic experience!",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-woman-stylish-outfit-pointing-left_176420-19342.jpg",
          imageAlt: "smiling diverse young woman",
        },
      ]}
      title="Trusted by Your Neighbors"
      description="Hear directly from satisfied customers who've experienced our commitment to quality and outstanding service firsthand."
      tag="What Our Clients Say"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "10+",
          title: "Years in Service",
          items: [
            "Deep local expertise",
            "Trusted community partner",
          ],
        },
        {
          id: "m2",
          value: "500+",
          title: "Projects Completed",
          items: [
            "Diverse client portfolio",
            "Successful outcomes",
          ],
        },
        {
          id: "m3",
          value: "98%",
          title: "Customer Satisfaction",
          items: [
            "Consistent positive feedback",
            "Dedicated support",
          ],
        },
        {
          id: "m4",
          value: "24/7",
          title: "Emergency Support",
          items: [
            "Always ready to help",
            "Rapid response",
          ],
        },
      ]}
      title="Years of Dedicated Service"
      description="Proudly serving our community with reliable solutions and exceptional results since our establishment. Our growth is a testament to our commitment and client satisfaction."
      tag="Our Impact"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Local Chamber of Commerce",
        "Community Builders Inc.",
        "Neighborhood Watch Alliance",
        "Main Street Merchants",
        "Service Pro Network",
        "Eco-Friendly Home Solutions",
        "Reliable Tradesmen Guild",
        "Urban Development Group",
      ]}
      title="Community Recognized and Supported"
      description="We're proud to work alongside and be recognized by leading local organizations, businesses, and industry bodies, reinforcing our commitment to excellence."
      tag="Partners & Affiliations"
      showCard={true}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "What areas do you serve?",
          content: "We proudly serve the entire local metropolitan area and surrounding counties. Please contact us to confirm service availability in your specific location.",
        },
        {
          id: "faq2",
          title: "How can I request a service or quote?",
          content: "You can easily request a service or a free quote by filling out the contact form below, or by giving us a call directly. Our team will get back to you promptly.",
        },
        {
          id: "faq3",
          title: "Are your technicians licensed and insured?",
          content: "Yes, all our technicians are fully licensed, certified, and insured professionals. We ensure the highest standards of safety and quality for every job.",
        },
        {
          id: "faq4",
          title: "What are your operating hours?",
          content: "Our standard operating hours are Monday to Friday, 9:00 AM to 5:00 PM. We also offer emergency services outside these hours. Please call for details.",
        },
        {
          id: "faq5",
          title: "Do you offer any guarantees on your work?",
          content: "Absolutely! We stand by the quality of our work with a comprehensive service guarantee. Your satisfaction is our top priority, and we ensure all projects meet our high standards.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Find quick answers to the most frequently asked questions about our services, process, and pricing. If your question isn't here, feel free to contact us directly!"
      faqsAnimation="slide-up"
      textPosition="left"
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get Your Free Quote Today"
      description="Reach out to our team for a personalized consultation or service inquiry. We're ready to help you with reliable and professional solutions for your home or business needs."
      inputs={[
        {
          name: "Name",
          type: "text",
          placeholder: "Your Full Name",
          required: true,
        },
        {
          name: "Email",
          type: "email",
          placeholder: "Your Email Address",
          required: true,
        },
        {
          name: "Phone",
          type: "tel",
          placeholder: "Your Phone Number",
          required: false,
        },
      ]}
      textarea={{
        name: "Message",
        placeholder: "Tell us about your project or inquiry...",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/businessman-making-phone-call_23-2147707530.jpg"
      imageAlt="friendly service agent on phone"
      mediaAnimation="none"
      mediaPosition="right"
      buttonText="Send My Inquiry"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/blurred-warm-light-city-night_23-2148055610.jpg"
      imageAlt="local neighborhood city lights blur"
      logoText="Local Business Services"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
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
        {
          title: "Connect",
          items: [
            {
              label: "Facebook",
              href: "#",
            },
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "LinkedIn",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Local Business Services. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
