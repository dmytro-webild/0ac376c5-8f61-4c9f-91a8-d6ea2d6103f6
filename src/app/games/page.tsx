"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Gamepad2, HelpCircle } from "lucide-react";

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

export default function GamesPage() {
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

      <div id="gaming-hub" data-section="gaming-hub">
        <FeatureCardTwentyOne
          title="Gaming Hub - Strategic Challenges"
          description="Master our collection of strategic games. Compete in tournaments, climb leaderboards, and earn gang-based achievements."
          tag="Gaming Arena"
          tagIcon={Gamepad2}
          tagAnimation="blur-reveal"
          accordionItems={[
            { id: "tic-tac-toe", title: "Tic-Tac-Toe Battles", content: "Classic strategy game with real-time multiplayer. Challenge your friends to quick matches, earn rankings, and unlock achievements. Features instant matchmaking and automated replay system. Compete for hourly, daily, and seasonal rankings." },
            { id: "sos-game", title: "SOS Word Game", content: "Build words strategically on the game board. Compete head-to-head with scoring multipliers, power-ups, and seasonal tournaments. Climb the leaderboards and become the SOS champion. Join tournaments with real-time scoreboards." },
            { id: "chess-master", title: "Chess Master", content: "Play classic chess with AI or real opponents. Choose difficulty levels, analyze games, and improve your rating. Features tournament mode, puzzle challenges, and spectator mode for advanced players." },
            { id: "xo-arena", title: "X-O Arena", content: "Extended Tic-Tac-Toe gameplay with larger boards and advanced tactics. Team battles, timed rounds, and special power-ups create intense competitive matches. Gang-based tournaments with exclusive rewards." },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/tic-tac-toe-game-interface-with-animated-1772608678045-ef3445da.png"
          imageAlt="Gaming Interface"
          mediaAnimation="slide-up"
          mediaPosition="left"
          useInvertedBackground={false}
          buttons={[{ text: "Start Playing", href: "/games" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="popular-games" data-section="popular-games">
        <ProductCardThree
          title="Popular Games Tournaments"
          description="Join active tournaments and compete for rewards, gang honor, and exclusive achievements."
          tag="Competitive Gaming"
          tagIcon={Gamepad2}
          tagAnimation="blur-reveal"
          products={[
            { id: "game-1", name: "Tic-Tac-Toe Championship", price: "Entry: Free", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/interactive-tic-tac-toe-game-board-inter-1772608678045-ef3445da.png?_wi=4", imageAlt: "Tic-Tac-Toe Championship" },
            { id: "game-2", name: "SOS Master League", price: "Entry: Free", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/sos-word-building-game-interface-with-le-1772608678251-06625279.png", imageAlt: "SOS Word Game" },
            { id: "game-3", name: "Chess Elite Tournament", price: "Entry: Free", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ATFDiuFwSrJsAngjXWhWZAgluu/elegant-chess-game-board-interface-with--1772608679128-c8a6e918.png", imageAlt: "Chess Tournament" },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "View All Tournaments", href: "/games" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="games-faq" data-section="games-faq">
        <FaqDouble
          title="Gaming FAQ"
          description="Get answers about tournaments, rankings, rules, and rewards."
          tag="Gaming Questions"
          tagIcon={HelpCircle}
          tagAnimation="blur-reveal"
          faqs={[
            { id: "faq-1", title: "How do I join a tournament?", content: "Navigate to the Gaming Hub, select your game, and click 'Join Tournament'. You'll be matched with players of similar skill levels. Gang tournaments have special entry requirements set by your gang leader." },
            { id: "faq-2", title: "How are rankings calculated?", content: "Rankings are based on win rates, tournament placements, head-to-head records, and participation frequency. Each game has its own ranking system with seasonal resets." },
            { id: "faq-3", title: "Can I play games with my gang?", content: "Yes! Create gang tournaments, set brackets, and compete as teams. Gang victories contribute to overall gang rankings and unlock exclusive gang rewards." },
            { id: "faq-4", title: "What are game rewards?", content: "Rewards include ranking points, exclusive badges, in-game currency, and gang honor. Top performers unlock special cosmetics and gang perks." },
            { id: "faq-5", title: "How do I improve my skill?", content: "Practice against AI, review replay analysis, learn from professionals via tutorial videos, and participate in skill-building workshops hosted in the community." },
            { id: "faq-6", title: "Are there play fair rules?", content: "Yes, all games have anti-cheat systems. Fair play violations result in warnings, account restrictions, or permanent bans. Report suspicious activity to moderation team." },
          ]}
          faqsAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="smooth"
          buttons={[{ text: "Report Issue", href: "#contact" }]}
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