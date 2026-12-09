/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider, useApp } from './context/AppContext';
import { NavigationDrawer, ToastBanner } from './components/Chrome';
import { HomeScreen } from './screens/HomeScreen';
import { ShopScreen } from './screens/ShopScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { PairStudioScreen } from './screens/PairStudioScreen';
import { PlayHubScreen } from './screens/PlayHubScreen';
import { ClubScreen } from './screens/ClubScreen';
import { BagScreen } from './screens/BagScreen';
import { JournalScreen } from './screens/JournalScreen';
import { JournalArticleScreen } from './screens/JournalArticleScreen';
import { OurStoryScreen } from './screens/OurStoryScreen';
import { ClassicFloralsScreen } from './screens/ClassicFloralsScreen';
import { DoxyChatScreen } from './screens/DoxyChatScreen';

function AppRouter() {
  const { screen } = useApp();

  return (
    <>
      {screen === 'home' && <HomeScreen />}
      {screen === 'shop' && <ShopScreen />}
      {screen === 'product' && <ProductDetailScreen />}
      {screen === 'pair' && <PairStudioScreen />}
      {screen === 'play' && <PlayHubScreen />}
      {screen === 'club' && <ClubScreen />}
      {screen === 'bag' && <BagScreen />}
      {screen === 'journal' && <JournalScreen />}
      {screen === 'journal-article' && <JournalArticleScreen />}
      {screen === 'our-story' && <OurStoryScreen />}
      {screen === 'classic-florals' && <ClassicFloralsScreen />}
      {screen === 'doxy-chat' && <DoxyChatScreen />}
      <NavigationDrawer />
      <ToastBanner />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
