"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Lock, Mail } from "lucide-react";

const navItems = [
  { name: "Home", id: "/" },
  { name: "Games", id: "/games" },
  { name: "Fitness", id: "/fitness" },
  { name: "Chat", id: "/chat" },
];

const navItemsForFooter = [
  { title: "Product", items: [{ label: "Games", href: "/games" }, { label: "Chat", href: "/chat" }, { label: "Video Calls", href: "/calls" }, { label: "Fitness", href: "/fitness" }] },
  { title: "Community", items: [{ label: "Gangs", href: "/gang" }, { label: "Leaderboards", href: "/leaderboards" }, { label: "Tournaments", href: "/tournaments" }, { label: "Events", href: "/events" }] },
  { title: "Support", items: [{ label: "Help Center", href: "/help" }, { label: "Contact Us", href: "#contact" }, { label: "Terms of Service", href: "/terms" }, { label: "Privacy Policy", href: "/privacy" }] },
];

export default function SignInPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="small"
      sizing="largeSizeMediumTitles"
      background="floatingGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="TOMAN"
          navItems={navItems.map((item) => ({ name: item.name, id: item.id }))}
          button={{ text: "Sign In", href: "/signin" }}
          animateOnLoad={true}
        />
      </div>

      <div id="signin-hero" data-section="signin-hero">
        <HeroBillboardRotatedCarousel
          title="Welcome Back, Warrior"
          description="Sign in to your TOMAN account and jump into the action. Your crew is waiting."
          background={{ variant: "sparkles-gradient" }}
          tag="Secure Portal"
          tagIcon={Lock}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Continue to Sign In", href: "#signin-form" },
            { text: "Create Account", href: "/signup" },
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            { id: "carousel-1", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/stylized-tokyo-revengers-inspired-sign-i-1772608677632-f71182f4.png?_wi=2", imageAlt: "TOMAN Sign In Portal" },
            { id: "carousel-2", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/interactive-tic-tac-toe-game-board-inter-1772608678045-ef3445da.png?_wi=3", imageAlt: "Gaming Experience" },
            { id: "carousel-3", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/modern-chat-interface-with-message-bubbl-1772608679968-e5b4136c.png?_wi=3", imageAlt: "Crew Communication" },
            { id: "carousel-4", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/video-calling-interface-with-multiple-pa-1772608681049-6152de30.png", imageAlt: "Video Connection" },
            { id: "carousel-5", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/fitness-workout-interface-for-easy-level-1772608682247-30c0065c.png?_wi=3", imageAlt: "Fitness Tracking" },
            { id: "carousel-6", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/tokyo-revengers-toman-gang-logo-design-w-1772608677756-e1881c03.png?_wi=2", imageAlt: "TOMAN Logo" },
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
          className="min-h-screen"
        />
      </div>

      <div id="signin-form" data-section="signin-form">
        <ContactSplit
          tag="Sign In Portal"
          title="Enter Your Credentials"
          description="Access your TOMAN account to connect with your crew, compete in games, and track your fitness progress. Secure login with gang-based access controls."
          tagIcon={Lock}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/gang-management-dashboard-showing-member-1772608681202-8f50d20f.png?_wi=6"
          imageAlt="TOMAN Secure Portal"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Email or username"
          buttonText="Sign In"
          termsText="By signing in, you accept our Terms of Service and Privacy Policy. New to TOMAN? Create an account now."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="TOMAN"
          copyrightText="© 2025 TOMAN. All rights reserved."
          columns={navItemsForFooter}
        />
      </div>
    </ThemeProvider>
  );
}