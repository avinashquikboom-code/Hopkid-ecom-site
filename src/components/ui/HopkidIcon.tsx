import React from 'react';
import {
  RiVipCrown2Fill,
  RiSearchLine,
  RiShoppingBag3Line,
  RiShoppingBag3Fill,
  RiHeart3Line,
  RiHeart3Fill,
  RiUser3Line,
  RiMenuLine,
  RiCloseLine,
  RiStarFill,
  RiTruckLine,
  RiTruckFill,
  RiLoopLeftLine,
  RiShieldCheckLine,
  RiAwardLine,
  RiAddLine,
  RiSubtractLine,
  RiDeleteBinLine,
  RiCoupon3Line,
  RiArrowRightLine,
  RiArrowLeftLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiTShirtLine,
  RiBearSmileLine,
  RiGamepadLine,
  RiSparkling2Line,
  RiGift2Line,
  RiFootprintLine,
  RiEmotionHappyLine,
  RiInstagramLine,
  RiFacebookCircleLine,
  RiTwitterXLine,
  RiCheckboxCircleFill,
  RiCheckboxBlankCircleLine,
  RiEqualizerLine,
  RiFileCopyLine,
  RiMapPinLine,
  RiWallet3Line,
  RiBankCardLine,
  RiBankLine,
  RiMoneyRupeeCircleLine,
  RiCustomerService2Line,
  RiInformationLine,
  RiLogoutBoxRLine,
  RiNotification3Line,
  RiCheckLine,
  RiZoomInLine,
  RiErrorWarningLine,
  RiFileList3Line,
  RiMailLine,
  RiLockLine,
  RiEyeLine,
  RiEyeOffLine,
  RiGoogleFill,
  RiAppleFill,
  RiMicLine,
  RiApps2Line,
  RiApps2Fill,
  RiHome5Line,
  RiHome5Fill,
  RiFileList3Fill,
  RiUser3Fill,
  type RemixiconComponentType,
} from '@remixicon/react';

export type HopkidWebIconName =
  | 'crown'
  | 'search'
  | 'cart'
  | 'heart'
  | 'user'
  | 'menu'
  | 'close'
  | 'star'
  | 'shipping'
  | 'returns'
  | 'shield'
  | 'award'
  | 'add'
  | 'subtract'
  | 'delete'
  | 'coupon'
  | 'arrowRight'
  | 'arrowLeft'
  | 'chevronLeft'
  | 'chevronRight'
  | 'boys'
  | 'girls'
  | 'baby'
  | 'toys'
  | 'ethnic'
  | 'accessories'
  | 'footwear'
  | 'gear'
  | 'instagram'
  | 'facebook'
  | 'twitter'
  | 'checkCircle'
  | 'circle'
  | 'filter'
  | 'copy'
  | 'mapPin'
  | 'wallet'
  | 'card'
  | 'bank'
  | 'rupee'
  | 'support'
  | 'info'
  | 'logout'
  | 'bell'
  | 'check'
  | 'zoomIn'
  | 'error'
  | 'orders'
  | 'mail'
  | 'lock'
  | 'eye'
  | 'eyeOff'
  | 'google'
  | 'apple'
  | 'mic'
  | 'home'
  | 'category';

const LINE_ICONS: Record<HopkidWebIconName, RemixiconComponentType> = {
  crown: RiVipCrown2Fill,
  search: RiSearchLine,
  cart: RiShoppingBag3Line,
  heart: RiHeart3Line,
  user: RiUser3Line,
  menu: RiMenuLine,
  close: RiCloseLine,
  star: RiStarFill,
  shipping: RiTruckLine,
  returns: RiLoopLeftLine,
  shield: RiShieldCheckLine,
  award: RiAwardLine,
  add: RiAddLine,
  subtract: RiSubtractLine,
  delete: RiDeleteBinLine,
  coupon: RiCoupon3Line,
  arrowRight: RiArrowRightLine,
  arrowLeft: RiArrowLeftLine,
  chevronLeft: RiArrowLeftSLine,
  chevronRight: RiArrowRightSLine,
  boys: RiTShirtLine,
  girls: RiHeart3Line,
  baby: RiBearSmileLine,
  toys: RiGamepadLine,
  ethnic: RiSparkling2Line,
  accessories: RiGift2Line,
  footwear: RiFootprintLine,
  gear: RiEmotionHappyLine,
  instagram: RiInstagramLine,
  facebook: RiFacebookCircleLine,
  twitter: RiTwitterXLine,
  checkCircle: RiCheckboxCircleFill,
  circle: RiCheckboxBlankCircleLine,
  filter: RiEqualizerLine,
  copy: RiFileCopyLine,
  mapPin: RiMapPinLine,
  wallet: RiWallet3Line,
  card: RiBankCardLine,
  bank: RiBankLine,
  rupee: RiMoneyRupeeCircleLine,
  support: RiCustomerService2Line,
  info: RiInformationLine,
  logout: RiLogoutBoxRLine,
  bell: RiNotification3Line,
  check: RiCheckLine,
  zoomIn: RiZoomInLine,
  error: RiErrorWarningLine,
  orders: RiFileList3Line,
  mail: RiMailLine,
  lock: RiLockLine,
  eye: RiEyeLine,
  eyeOff: RiEyeOffLine,
  google: RiGoogleFill,
  apple: RiAppleFill,
  mic: RiMicLine,
  home: RiHome5Line,
  category: RiApps2Line,
};

const FILL_ICONS: Partial<Record<HopkidWebIconName, RemixiconComponentType>> = {
  cart: RiShoppingBag3Fill,
  heart: RiHeart3Fill,
  shipping: RiTruckFill,
  home: RiHome5Fill,
  category: RiApps2Fill,
  orders: RiFileList3Fill,
  user: RiUser3Fill,
};

interface HopkidIconProps {
  name: HopkidWebIconName;
  active?: boolean;
  className?: string;
}

export const HopkidIcon: React.FC<HopkidIconProps> = ({
  name,
  active = false,
  className,
}) => {
  const IconComponent =
    (active ? FILL_ICONS[name] : undefined) ?? LINE_ICONS[name];
  return <IconComponent className={className} aria-hidden="true" />;
};
