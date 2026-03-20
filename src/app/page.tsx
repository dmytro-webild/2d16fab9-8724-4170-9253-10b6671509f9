"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroLogoBillboardSplit from "@/components/sections/hero/HeroLogoBillboardSplit";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardTen from "@/components/sections/feature/FeatureCardTen";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import PricingCardNine from "@/components/sections/pricing/PricingCardNine";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Award, BarChart3, Calendar, CheckCircle, Film, Image, Palette, SmilePlus, Sparkles, Target, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="blurBottom"
      cardStyle="glass-elevated"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Services", id: "services" },
            { name: "Portfolio", id: "portfolio" },
            { name: "About", id: "about" },
            { name: "Pricing", id: "pricing" }
          ]}
          brandName="Creative Studio"
          button={{ text: "Get Started", href: "#contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboardSplit
          logoText="Creative Studio"
          description="Award-winning social media strategies that transform brands into industry leaders. We combine data-driven insights with creative excellence to deliver measurable results for ambitious brands."
          background={{ variant: "blurBottom" }}
          buttons={[
            { text: "View Our Work", href: "#portfolio" },
            { text: "Schedule Consultation", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          layoutOrder="default"
          imageSrc="http://img.b2bpic.net/free-photo/group-business-executives-discussing-laptop-their-des_1170-1929.jpg"
          imageAlt="Creative agency team collaborating on social media strategy"
          mediaAnimation="opacity"
          frameStyle="card"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="About Us"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          title="We Transform Social Media Into Your Competitive Advantage"
          useInvertedBackground={true}
          buttons={[{ text: "Learn More", href: "#services" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTen
          title="Our Expert Services"
          description="Comprehensive social media solutions tailored to elevate your brand presence and drive measurable business results across all major platforms."
          tag="Core Expertise"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          features={[
            {
              id: "1",              title: "Social Media Strategy",              description: "Data-driven strategies that align with your business goals and resonate with your target audience across all platforms.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/woman-teaching-kids-english-lesson-online_23-2148962981.jpg",                imageAlt: "Social media marketing strategy and planning"
              },
              items: [
                { icon: Target, text: "Audience Research & Targeting" },
                { icon: TrendingUp, text: "Growth Strategy Planning" },
                { icon: Calendar, text: "Content Calendar Management" }
              ],
              reverse: false
            },
            {
              id: "2",              title: "Creative Content Production",              description: "High-quality visual and video content that captures attention and drives engagement with your community.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/young-cheerful-vlogger-recording-subscribers-famous-influencer-social-media_482257-24877.jpg",                imageAlt: "Professional content creation and production"
              },
              items: [
                { icon: Film, text: "Video Production & Editing" },
                { icon: Image, text: "Professional Photography" },
                { icon: Palette, text: "Graphic Design & Branding" }
              ],
              reverse: true
            },
            {
              id: "3",              title: "Analytics & Reporting",              description: "Transparent insights and detailed performance reports that prove ROI and guide strategic optimization.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/side-view-mature-man-analyzing-documents-night_329181-17576.jpg",                imageAlt: "Marketing analytics dashboard and performance metrics"
              },
              items: [
                { icon: BarChart3, text: "Performance Tracking" },
                { icon: Zap, text: "Real-time Analytics Dashboard" },
                { icon: Award, text: "ROI Optimization Reports" }
              ],
              reverse: false
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          buttons={[{ text: "Explore All Services", href: "#pricing" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <ProductCardTwo
          title="Case Studies & Success Stories"
          description="Proven results from brands that trusted us to transform their social presence into a powerful business asset."
          tag="Portfolio"
          tagIcon={Award}
          tagAnimation="slide-up"
          products={[
            {
              id: "case-1",              brand: "E-Commerce Brand",              name: "250% Engagement Growth",              price: "+$2.5M Revenue",              rating: 5,
              reviewCount: "6-month campaign",              imageSrc: "http://img.b2bpic.net/free-vector/landing-page-template-business_23-2148229849.jpg",              imageAlt: "Case study: Successful marketing campaign results"
            },
            {
              id: "case-2",              brand: "Lifestyle Company",              name: "Viral Campaign Launch",              price: "5M+ Impressions",              rating: 5,
              reviewCount: "3-month project",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-teenage-friends-taking-selfie_23-2150521873.jpg",              imageAlt: "Case study: Influencer marketing collaboration"
            },
            {
              id: "case-3",              brand: "Tech Startup",              name: "15K Qualified Leads",              price: "300% ROI",              rating: 5,
              reviewCount: "Annual partnership",              imageSrc: "http://img.b2bpic.net/free-vector/marketing-content-flat-background_23-2148003200.jpg",              imageAlt: "Case study: E-commerce social media sales campaign"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[{ text: "View All Case Studies", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          metrics={[
            {
              id: "1",              value: "500+",              title: "Campaigns Delivered",              description: "Successful projects across diverse industries",              icon: Zap
            },
            {
              id: "2",              value: "98%",              title: "Client Satisfaction",              description: "Long-term partnership retention rate",              icon: SmilePlus
            },
            {
              id: "3",              value: "$50M+",              title: "Client Revenue",              description: "Generated through our strategies",              icon: TrendingUp
            },
            {
              id: "4",              value: "12 Years",              title: "Industry Experience",              description: "Proven track record of excellence",              icon: Award
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          title="Industry-Leading Results"
          description="We measure success by your growth. Our metrics prove our commitment to delivering exceptional outcomes."
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Get Your Strategy", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="What Our Clients Say"
          description="Hear directly from brands we've partnered with about their experience working with our team."
          testimonials={[
            {
              id: "1",              title: "Transformed Our Brand",              quote: "Creative Studio completely transformed how we approach social media. Their strategic insights and creative excellence delivered results beyond our expectations.",              name: "Sarah Mitchell",              role: "CEO",              imageSrc: "http://img.b2bpic.net/free-photo/professional-woman-stylish-suit-office_23-2150167727.jpg",              imageAlt: "Sarah Mitchell, CEO"
            },
            {
              id: "2",              title: "Real ROI, Real Results",              quote: "We partnered with them for a 6-month campaign and generated $2.5M in revenue. Their data-driven approach is unmatched in the industry.",              name: "James Chen",              role: "Marketing Director",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-elegant-bearded-man-dressed-wool-jacket-bow-tie_613910-3110.jpg",              imageAlt: "James Chen, Marketing Director"
            },
            {
              id: "3",              title: "Creative Excellence",              quote: "The creative team's content is consistently outstanding. Our engagement rates have increased by 250% and our brand presence is stronger than ever.",              name: "Emma Rodriguez",              role: "Brand Manager",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-bearded-smiling-black-man-wool-suit_613910-16049.jpg",              imageAlt: "Emma Rodriguez, Brand Manager"
            },
            {
              id: "4",              title: "Outstanding Partnership",              quote: "Professional, strategic, and results-oriented. They've become an essential extension of our marketing team and we couldn't imagine working without them.",              name: "Michael Thompson",              role: "Founder",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-outdoor-businessman_23-2148763884.jpg",              imageAlt: "Michael Thompson, Founder"
            },
            {
              id: "5",              title: "Game-Changing Strategy",              quote: "Their strategic approach to our viral campaign was brilliant. The execution was flawless and our engagement skyrocketed. Highly recommended.",              name: "Lisa Park",              role: "VP of Marketing",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-middle-aged-business-leader-window_1262-5674.jpg",              imageAlt: "Lisa Park, VP of Marketing"
            },
            {
              id: "6",              title: "Exceeded All Expectations",              quote: "Working with Creative Studio was the best decision we made for our social media strategy. They deliver on every promise and then some.",              name: "David Anderson",              role: "COO",              imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1665.jpg",              imageAlt: "David Anderson, COO"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardNine
          title="Transparent Pricing for Every Business"
          description="Choose the perfect package to scale your social media presence. All plans include dedicated support and monthly strategy reviews."
          tag="Pricing Plans"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          plans={[
            {
              id: "starter",              title: "Starter",              price: "$2,500",              period: "per month",              features: [
                "1 Social Media Platform",                "4 Posts Per Week",                "Basic Analytics",                "Community Management",                "Monthly Strategy Call"
              ],
              button: { text: "Get Started", href: "#contact" }
            },
            {
              id: "professional",              title: "Professional",              price: "$5,000",              period: "per month",              features: [
                "3 Social Media Platforms",                "12 Posts Per Week",                "Advanced Analytics",                "Content Creation",                "Weekly Strategy Calls",                "Influencer Outreach"
              ],
              button: { text: "Get Started", href: "#contact" }
            },
            {
              id: "premium",              title: "Premium",              price: "$10,000",              period: "per month",              features: [
                "5 Social Media Platforms",                "25+ Posts Per Week",                "Premium Analytics & Reporting",                "Video Production",                "Daily Community Management",                "Paid Ad Management",                "Dedicated Account Manager"
              ],
              button: { text: "Get Started", href: "#contact" }
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Custom Enterprise Plans", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get In Touch"
          title="Ready to Elevate Your Social Presence?"
          description="Schedule a free consultation with our team and discover how we can transform your brand's social media strategy."
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "blurBottom" }}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/goals-oriented-women-hold-online-business-meeting-via-video-call_482257-118626.jpg"
          imageAlt="Professional team in modern office workspace"
          mediaAnimation="opacity"
          mediaPosition="right"
          inputPlaceholder="Enter your email address"
          buttonText="Schedule Consultation"
          termsText="By contacting us, you agree to our Terms and Conditions and Privacy Policy."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Services",              items: [
                { label: "Social Media Strategy", href: "#services" },
                { label: "Content Creation", href: "#services" },
                { label: "Analytics & Reporting", href: "#services" },
                { label: "Paid Advertising", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "Twitter", href: "https://twitter.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "Instagram", href: "https://instagram.com" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Disclaimer", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2024 Creative Studio. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}