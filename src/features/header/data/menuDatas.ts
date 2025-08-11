// icons importing
import cameraIcon from "../../../assets/icons/camera-icon.svg";
import listIcon from "../../../assets/icons/list-icon.svg";
import wishlistIcon from "../../../assets/icons/wishlist-icon.svg";
import chatIcon from "../../../assets/icons/chat-icon.svg";
import helpIcon from "../../../assets/icons/help-icon.svg";
import worldIcon from "../../../assets/icons/world-icon.svg";
import eliteIcon from "../../../assets/icons/elite-pkg-icon.svg";

// importing types
import type { NavItem } from "../types";

export const mainMenus: NavItem[] = [
  {
    name: "Start selling",
    img: {
      src: cameraIcon,
      alt: "camera icon",
    },
  },
  {
    name: "My ADS",
    img: {
      src: listIcon,
      alt: "my ads icon",
    },
  },
  {
    name: "Wishlist",
    img: {
      src: wishlistIcon,
      alt: "wishlist icon",
    },
  },
  {
    name: "Elite packages for Buyers",
    img: {
      src: eliteIcon,
      alt: "my ads icon",
    },
    isNew: true,
  },
  {
    name: "Chat",
    img: {
      src: chatIcon,
      alt: "chatIcon icon",
    },
  },
];

export const supportAndLanguage: NavItem[] = [
  {
    name: "Help",
    img: {
      src: helpIcon,
      alt: "help icon",
    },
  },
  {
    name: "Select language",
    img: {
      src: worldIcon,
      alt: "world icon",
    },
  },
];
