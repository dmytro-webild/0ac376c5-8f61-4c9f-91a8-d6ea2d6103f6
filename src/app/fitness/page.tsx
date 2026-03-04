"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import SplitAbout from "@/components/sections/about/SplitAbout";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Dumbbell, Heart, TrendingUp } from "lucide-react";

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

export default function FitnessPage() {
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

      <div id="fitness-intro" data-section="fitness-intro">
        <SplitAbout
          title="AI-Powered Fitness Training"
          description="Transform your body with scientifically-designed workouts. Track your progress with AI coaching, real-time form correction, and personalized difficulty adjustments based on your performance."
          tag="Level Up Your Physique"
          tagIcon={Dumbbell}
          tagAnimation="blur-reveal"
          bulletPoints={[
            { title: "AI Form Correction", description: "Real-time feedback on exercise technique and posture", icon: Heart },
            { title: "Progressive Overload", description: "Automatically adjusts difficulty as you improve", icon: TrendingUp },
            { title: "Workout Tracking", description: "Detailed stats on reps, sets, calories, and improvements", icon: Dumbbell },
            { title: "Solo Leveling Coach", description: "Anime-inspired progression system with level-ups", icon: TrendingUp },
            { title: "Gang Fitness Challenges", description: "Compete with your crew in fitness battles", icon: Heart },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/solo-leveling-inspired-ai-fitness-coach--1772608678724-3227ca49.png?_wi=2"
          imageAlt="AI Fitness Coach"
          mediaAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Start Training Now", href: "/fitness" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="workout-programs" data-section="workout-programs">
        <ProductCardThree
          title="Progressive Workout Programs"
          description="Choose your challenge level and begin your fitness journey. All programs include 4 core exercises: pushups, pull-ups, sit-ups, and squats."
          tag="Train Your Body"
          tagIcon={Dumbbell}
          tagAnimation="blur-reveal"
          products={[
            { id: "easy", name: "Easy Level", price: "10 Reps", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/fitness-workout-interface-for-easy-level-1772608682247-30c0065c.png?_wi=4", imageAlt: "Beginner Workout" },
            { id: "medium", name: "Medium Challenge", price: "30 Reps", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/fitness-workout-interface-for-medium-lev-1772608678672-4546580b.png?_wi=2", imageAlt: "Intermediate Workout" },
            { id: "hard", name: "Hard Intense", price: "50 Reps", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/challenging-fitness-workout-interface-fo-1772608679161-cf19c1b9.png?_wi=2", imageAlt: "Advanced Workout" },
            { id: "pro", name: "Pro Elite", price: "80 Reps", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/professional-fitness-workout-interface-f-1772608678578-0447ad28.png?_wi=2", imageAlt: "Professional Workout" },
            { id: "expert", name: "Expert Master", price: "100 Reps", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/expert-level-fitness-workout-interface-f-1772608684101-476f38bf.png?_wi=2", imageAlt: "Expert Workout" },
            { id: "coaching", name: "Solo Leveling AI", price: "Personalized", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/solo-leveling-inspired-ai-fitness-coach--1772608678724-3227ca49.png?_wi=3", imageAlt: "AI Coach" },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Join Training", href: "/fitness" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="fitness-stats" data-section="fitness-stats">
        <MetricCardEleven
          title="Community Fitness Achievements"
          description="See the incredible results our fitness community is achieving together."
          tag="Training Results"
          tagIcon={TrendingUp}
          tagAnimation="blur-reveal"
          metrics={[
            { id: "total-workouts", value: "500K+", title: "Total Workouts", description: "Fitness sessions completed by our community", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/expert-level-fitness-workout-interface-f-1772608684101-476f38bf.png?_wi=3", imageAlt: "Workouts Completed" },
            { id: "calories-burned", value: "50M+", title: "Calories Burned", description: "Total energy expended across all workouts", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/professional-fitness-workout-interface-f-1772608678578-0447ad28.png?_wi=3", imageAlt: "Calories Burned" },
            { id: "active-athletes", value: "100K+", title: "Active Athletes", description: "Community members training regularly", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/fitness-workout-interface-for-medium-lev-1772608678672-4546580b.png?_wi=3", imageAlt: "Active Members" },
            { id: "level-ups", value: "50K+", title: "Level Ups Achieved", description: "Members progressing through fitness levels", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/solo-leveling-inspired-ai-fitness-coach--1772608678724-3227ca49.png?_wi=4", imageAlt: "Level Ups" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "View Leaderboards", href: "/fitness" }]}
          buttonAnimation="blur-reveal"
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