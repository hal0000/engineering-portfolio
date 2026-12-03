const googlePlay = "https://play.google.com/store/apps/details?id=com.digitoygames.";
const portfolioAssets = "https://halilmentes.com/static/";

export const stores = {
  googleplay: { name: "Google Play", icon: "googleplay" },
  appstore: { name: "App Store", icon: "appstore" },
  facebook: { name: "Facebook", icon: "facebook" },
  epicgames: { name: "Epic Games Store", icon: "epicgames" },
  steam: { name: "Steam", icon: "steam" },
};

export const iconBase = "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/";

export const games = [
  {
    name: "Okey Extra", googlePlayDownloadFloor: 1_000_000, genre: "Multiplayer tile game",
    logo: portfolioAssets + "okeyextra-logo.jpg",
    links: {
      googleplay: googlePlay + "okeyextra",
      appstore: "https://apps.apple.com/tr/app/okey-extra/id990927796",
      facebook: "https://www.facebook.com/okeyexxtra/",
    },
  },
  {
    name: "101 Okey Extra", googlePlayDownloadFloor: 1_000_000, genre: "Multiplayer tile game",
    logo: portfolioAssets + "101extra-logo.jpg",
    links: {
      googleplay: googlePlay + "yuzbirextra",
      appstore: "https://apps.apple.com/tr/app/101-y%C3%BCzbir-okey-extra/id1141423781",
      facebook: "https://www.facebook.com/101extraokey/",
    },
  },
  {
    name: "Gin Rummy Extra", googlePlayDownloadFloor: 1_000_000, genre: "Multiplayer card game",
    logo: portfolioAssets + "ginrummyextra-logo.jpg",
    links: {
      googleplay: googlePlay + "ginrummy",
      appstore: "https://apps.apple.com/us/app/gin-rummy-extra-multiplayer/id1447807669",
    },
  },
  {
    name: "Can Okey", googlePlayDownloadFloor: 100_000, genre: "Multiplayer tile game",
    logo: portfolioAssets + "canokey-logo.jpg",
    links: {
      googleplay: googlePlay + "canokey",
      facebook: "https://www.facebook.com/0keycan/",
    },
  },
  {
    name: "Poker Extra", googlePlayDownloadFloor: 100_000, genre: "Multiplayer Texas Hold’em",
    logo: portfolioAssets + "pokerextra-logo.jpg",
    links: {
      googleplay: googlePlay + "pokerextra",
      appstore: "https://apps.apple.com/tr/app/poker-extra-texas-holdem/id1047562049",
    },
  },
  {
    name: "Tekel Okey", googlePlayDownloadFloor: 100_000, genre: "Multiplayer tile game",
    logo: portfolioAssets + "tekel-logo.jpg",
    links: {
      googleplay: googlePlay + "tekelokey2",
      appstore: "https://apps.apple.com/tr/app/okey-tekel-okey/id681105354",
    },
  },
  {
    name: "Rakkip Okey", googlePlayDownloadFloor: 100_000, genre: "Multiplayer tile game",
    logo: portfolioAssets + "rakkip-logo.jpg",
    links: { googleplay: googlePlay + "rakkip" },
  },
];
