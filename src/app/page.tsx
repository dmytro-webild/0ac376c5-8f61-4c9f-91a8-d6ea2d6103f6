"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import SplitAbout from "@/components/sections/about/SplitAbout";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import TeamCardOne from "@/components/sections/team/TeamCardOne";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBase from "@/components/sections/footer/FooterBase";
import Link from "next/link";
import { Zap, MessageCircle, Video, Gamepad2, Dumbbell, Users, Crown, Settings, Star, HelpCircle, Mail, Lock } from "lucide-react";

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

export default function HomePage() {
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
          button={{ text: "Enter TOMAN Now", href: "/signin" }}
          animateOnLoad={true}
        />
      </div>

      <div id="auth-signin" data-section="auth-signin">
        <HeroBillboardRotatedCarousel
          title="Sign In to TOMAN"
          description="Enter the gang. Connect with your crew, compete in epic battles, and level up your fitness game."
          background={{ variant: "sparkles-gradient" }}
          tag="Sign In Portal"
          tagIcon={Lock}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Enter TOMAN Now", href: "/signin" },
            { text: "New Member?", href: "/signup" },
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            { id: "carousel-1", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/stylized-tokyo-revengers-inspired-sign-i-1772608677632-f71182f4.png?_wi=1", imageAlt: "TOMAN Sign In" },
            { id: "carousel-2", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/mobile-app-dashboard-interface-showing-s-1772608678317-5cdc12be.png?_wi=1", imageAlt: "TOMAN Dashboard" },
            { id: "carousel-3", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/modern-chat-interface-with-message-bubbl-1772608679968-e5b4136c.png?_wi=1", imageAlt: "TOMAN Chat" },
            { id: "carousel-4", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/interactive-tic-tac-toe-game-board-inter-1772608678045-ef3445da.png?_wi=1", imageAlt: "TOMAN Games" },
            { id: "carousel-5", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/fitness-workout-interface-for-easy-level-1772608682247-30c0065c.png?_wi=1", imageAlt: "TOMAN Fitness" },
            { id: "carousel-6", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/tokyo-revengers-toman-gang-logo-design-w-1772608677756-e1881c03.png?_wi=1", imageAlt: "TOMAN Logo" },
          ]}
          autoPlay={true}
          autoPlayInterval={3000}
          className="min-h-screen"
        />
      </div>

      <div id="home-section" data-section="home-section">
        <SplitAbout
          title="Welcome to TOMAN"
          description="Your ultimate platform for social gaming, real-time communication, fitness tracking, and gang management. Connect with friends, compete in multiplayer games, track your workouts with AI coaching, and build your digital gang."
          tag="Dashboard Hub"
          tagIcon={Zap}
          tagAnimation="blur-reveal"
          bulletPoints={[
            { title: "Real-Time Chat", description: "Instant messaging with gang members and friends", icon: MessageCircle },
            { title: "Video & Voice Calls", description: "Crystal clear HD video and voice communication", icon: Video },
            { title: "Multiplayer Games", description: "Tic-Tac-Toe, Chess, SOS, and competitive gaming", icon: Gamepad2 },
            { title: "AI Fitness Coach", description: "Solo Leveling powered workout tracking and progression", icon: Dumbbell },
            { title: "Gang Management", description: "Build and manage your crew with hierarchies", icon: Users },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/mobile-app-dashboard-interface-showing-s-1772608678317-5cdc12be.png?_wi=2"
          imageAlt="TOMAN Home Dashboard"
          mediaAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Explore Dashboard", href: "/" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="gaming-section" data-section="gaming-section">
        <FeatureCardTwentyOne
          title="Battle in Epic Games"
          description="Challenge your friends and rivals in our collection of strategic and competitive games."
          tag="Gaming Hub"
          tagIcon={Gamepad2}
          tagAnimation="blur-reveal"
          accordionItems={[
            { id: "tic-tac-toe", title: "Tic-Tac-Toe Battles", content: "Classic strategy game with real-time multiplayer. Challenge your friends to quick matches, earn rankings, and unlock achievements. Features instant matchmaking and automated replay system." },
            { id: "sos-game", title: "SOS Word Game", content: "Build words strategically on the game board. Compete head-to-head with scoring multipliers, power-ups, and seasonal tournaments. Climb the leaderboards and become the SOS champion." },
            { id: "chess-master", title: "Chess Master", content: "Play classic chess with AI or real opponents. Choose difficulty levels, analyze games, and improve your rating. Features tournament mode, puzzle challenges, and spectator mode." },
            { id: "xo-arena", title: "X-O Arena", content: "Extended Tic-Tac-Toe gameplay with larger boards and advanced tactics. Team battles, timed rounds, and special power-ups create intense competitive matches." },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/interactive-tic-tac-toe-game-board-inter-1772608678045-ef3445da.png?_wi=2"
          imageAlt="TOMAN Gaming"
          mediaAnimation="slide-up"
          mediaPosition="right"
          useInvertedBackground={false}
          buttons={[{ text: "Enter Game Hub", href: "/games" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="chat-section" data-section="chat-section">
        <SplitAbout
          title="Real-Time Chat & Communication"
          description="Stay connected with your gang. Send instant messages, share media, create group chats, and communicate seamlessly across all devices."
          tag="Chat Platform"
          tagIcon={MessageCircle}
          tagAnimation="blur-reveal"
          bulletPoints={[
            { title: "Instant Messaging", description: "Send and receive messages in real-time with push notifications", icon: MessageCircle },
            { title: "Group Chats", description: "Create gang-specific channels and coordinate with your crew", icon: Users },
            { title: "Media Sharing", description: "Share photos, videos, and files directly in chat", icon: MessageCircle },
            { title: "Message Search", description: "Find any past conversation with powerful search functionality", icon: MessageCircle },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/modern-chat-interface-with-message-bubbl-1772608679968-e5b4136c.png?_wi=2"
          imageAlt="TOMAN Chat Interface"
          mediaAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          imagePosition="left"
          buttons={[{ text: "Open Chat", href: "/chat" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="fitness-section" data-section="fitness-section">
        <ProductCardThree
          title="Fitness Training Programs"
          description="Progressive workout plans with AI-powered form correction and real-time rep counting"
          tag="Level Up Your Fitness"
          tagIcon={Dumbbell}
          tagAnimation="blur-reveal"
          products={[
            { id: "easy-workout", name: "Easy Level Training", price: "10 Reps x 4 Exercises", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/fitness-workout-interface-for-easy-level-1772608682247-30c0065c.png?_wi=2", imageAlt: "Easy Workout - 10 pushups, 10 pull-ups, 10 sit-ups, 10 squats" },
            { id: "medium-workout", name: "Medium Level Challenge", price: "30 Reps x 4 Exercises", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/fitness-workout-interface-for-medium-lev-1772608678672-4546580b.png?_wi=1", imageAlt: "Medium Workout - 30 pushups, 30 pull-ups, 30 sit-ups, 30 squats" },
            { id: "hard-workout", name: "Hard Level Intense", price: "50 Reps x 4 Exercises", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/challenging-fitness-workout-interface-fo-1772608679161-cf19c1b9.png?_wi=1", imageAlt: "Hard Workout - 50 pushups, 50 pull-ups, 50 sit-ups, 50 squats" },
            { id: "pro-workout", name: "Pro Level Elite", price: "80 Reps x 4 Exercises", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/professional-fitness-workout-interface-f-1772608678578-0447ad28.png?_wi=1", imageAlt: "Pro Workout - 80 pushups, 80 pull-ups, 80 sit-ups, 80 squats" },
            { id: "expert-workout", name: "Expert Level Master", price: "100 Reps x 4 Exercises", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/expert-level-fitness-workout-interface-f-1772608684101-476f38bf.png?_wi=1", imageAlt: "Expert Workout - 100 pushups, 100 pull-ups, 100 sit-ups, 100 squats" },
            { id: "solo-leveling", name: "Solo Leveling AI Coach", price: "Personalized Training", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/solo-leveling-inspired-ai-fitness-coach--1772608678724-3227ca49.png?_wi=1", imageAlt: "Solo Leveling AI Fitness Coach" },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Start Training", href: "/fitness" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="gang-section" data-section="gang-section">
        <TeamCardOne
          title="Gang Management"
          description="Build and lead your crew. Organize members, assign roles, track gang statistics, and manage hierarchies."
          tag="Crew Leadership"
          tagIcon={Crown}
          tagAnimation="blur-reveal"
          members={[
            { id: "gang-leader", name: "Gang Leader", role: "Executive", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/gang-management-dashboard-showing-member-1772608681202-8f50d20f.png?_wi=1", imageAlt: "Gang Leader" },
            { id: "vice-commander", name: "Vice Commander", role: "Management", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/gang-management-dashboard-showing-member-1772608681202-8f50d20f.png?_wi=2", imageAlt: "Vice Commander" },
            { id: "captain", name: "Squad Captain", role: "Leadership", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/gang-management-dashboard-showing-member-1772608681202-8f50d20f.png?_wi=3", imageAlt: "Squad Captain" },
            { id: "member", name: "Crew Member", role: "Active", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/gang-management-dashboard-showing-member-1772608681202-8f50d20f.png?_wi=4", imageAlt: "Crew Member" },
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Manage Gang", href: "/gang" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="admin-section" data-section="admin-section">
        <MetricCardEleven
          title="Admin Analytics"
          description="Monitor platform health, user activity, and system performance with comprehensive metrics."
          tag="System Control"
          tagIcon={Settings}
          tagAnimation="blur-reveal"
          metrics={[
            { id: "active-users", value: "50K+", title: "Active Users", description: "Online and engaged members across all platforms", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/professional-admin-control-panel-with-us-1772608678550-119cfad9.png?_wi=1", imageAlt: "Active Users" },
            { id: "daily-matches", value: "25K", title: "Daily Game Matches", description: "Competitive gaming sessions played daily", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/professional-admin-control-panel-with-us-1772608678550-119cfad9.png?_wi=2", imageAlt: "Game Matches" },
            { id: "system-uptime", value: "99.9%", title: "System Uptime", description: "Continuous platform availability and reliability", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/professional-admin-control-panel-with-us-1772608678550-119cfad9.png?_wi=3", imageAlt: "System Uptime" },
            { id: "total-gangs", value: "5K+", title: "Active Gangs", description: "Community-built organizations and crews", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/professional-admin-control-panel-with-us-1772608678550-119cfad9.png?_wi=4", imageAlt: "Total Gangs" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Access Admin Panel", href: "/admin" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="testimonials-section" data-section="testimonials-section">
        <TestimonialCardSixteen
          title="What Our Community Says"
          description="Hear from active TOMAN members and fitness enthusiasts about their experiences"
          tag="User Testimonials"
          tagIcon={Star}
          tagAnimation="blur-reveal"
          testimonials={[
            { id: "testimonial-1", name: "Takashi", role: "Gang Leader", company: "Midnight Crew", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/user-profile-page-showing-gaming-stats-f-1772608679175-7626a519.png?_wi=1", imageAlt: "Takashi" },
            { id: "testimonial-2", name: "Yuki", role: "Fitness Coach", company: "Elite Trainers", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/user-profile-page-showing-gaming-stats-f-1772608679175-7626a519.png?_wi=2", imageAlt: "Yuki" },
            { id: "testimonial-3", name: "Akira", role: "Gaming Streamer", company: "Pro Gamers", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/user-profile-page-showing-gaming-stats-f-1772608679175-7626a519.png?_wi=3", imageAlt: "Akira" },
          ]}
          kpiItems={[
            { value: "100K+", label: "Community Members" },
            { value: "98%", label: "User Satisfaction" },
            { value: "500+", label: "Gangs Registered" },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Join Community", href: "/signup" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="faq-section" data-section="faq-section">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about TOMAN platform, features, and community"
          tag="Help Center"
          tagIcon={HelpCircle}
          tagAnimation="blur-reveal"
          faqs={[
            { id: "faq-1", title: "How do I create a gang on TOMAN?", content: "To create a gang, navigate to the Gang Management section, click 'Create New Gang', set a name and logo, then invite members from your friends list. You become the gang leader automatically." },
            { id: "faq-2", title: "What are the fitness levels?", content: "TOMAN offers 5 progressive fitness levels: Easy (10 reps), Medium (30 reps), Hard (50 reps), Pro (80 reps), and Expert (100 reps) for each exercise type including pushups, pull-ups, sit-ups, and squats." },
            { id: "faq-3", title: "How does the Solo Leveling AI coach work?", content: "The AI coach tracks your workout progress, provides personalized form correction, adjusts difficulty based on your performance, and creates custom training plans to help you level up your fitness." },
            { id: "faq-4", title: "Can I play games with my gang?", content: "Yes! All games support both 1-on-1 matches and gang-based tournaments. Create tournament brackets, compete as teams, and earn gang rankings." },
            { id: "faq-5", title: "Is video calling available for group calls?", content: "Yes, TOMAN supports group video calls with up to 20+ participants, screen sharing, and gang-specific call channels for organized meetings." },
            { id: "faq-6", title: "How do I become an admin?", content: "Admin access is granted through a secure application process or by invitation from current admins. Admins manage user accounts, moderate content, and oversee platform health." },
            { id: "faq-7", title: "What games are available on TOMAN?", content: "TOMAN features Tic-Tac-Toe, SOS Word Game, Chess Master, and X-O Arena. Each game includes single-player, multiplayer, and tournament modes." },
            { id: "faq-8", title: "Can I track my fitness across devices?", content: "Yes! Your fitness data syncs across all devices. Start a workout on mobile, continue on desktop, and all progress is tracked and saved." },
          ]}
          faqsAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="smooth"
          buttons={[{ text: "Contact Support", href: "#contact" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="contact-section" data-section="contact-section">
        <ContactSplit
          tag="Get In Touch"
          title="Join the TOMAN Revolution"
          description="Subscribe to our newsletter for exclusive game tournaments, fitness challenges, and community events. Be the first to know about new features and updates."
          tagIcon={Mail}
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/gang-management-dashboard-showing-member-1772608681202-8f50d20f.png?_wi=5"
          imageAlt="TOMAN Community"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Subscribe Now"
          termsText="We respect your privacy. Unsubscribe at any time. By subscribing, you agree to receive updates about TOMAN."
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
