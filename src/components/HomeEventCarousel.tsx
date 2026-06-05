import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { useCallback, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import {
  carouselRightFadeColors,
  carouselRightFadeLocations,
  layout,
} from '@/constants/theme';

const EDGE_FADE_SCROLL_THRESHOLD = 8;

type EdgeFadeVisibility = {
  showLeft: boolean;
  showRight: boolean;
};

function getEdgeFadeVisibility(
  scrollX: number,
  contentWidth: number,
  viewportWidth: number,
): EdgeFadeVisibility {
  const maxScrollX = Math.max(0, contentWidth - viewportWidth);

  return {
    showLeft: scrollX > EDGE_FADE_SCROLL_THRESHOLD,
    showRight:
      maxScrollX > EDGE_FADE_SCROLL_THRESHOLD &&
      scrollX < maxScrollX - EDGE_FADE_SCROLL_THRESHOLD,
  };
}

type HomeEventCarouselProps = {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function HomeEventCarousel({ children, contentContainerStyle }: HomeEventCarouselProps) {
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(false);
  const scrollXRef = useRef(0);
  const contentWidthRef = useRef(0);
  const viewportWidthRef = useRef(0);
  const edgeFadeRef = useRef<EdgeFadeVisibility>({ showLeft: false, showRight: false });

  const syncEdgeFades = useCallback(() => {
    const next = getEdgeFadeVisibility(
      scrollXRef.current,
      contentWidthRef.current,
      viewportWidthRef.current,
    );

    if (
      next.showLeft === edgeFadeRef.current.showLeft &&
      next.showRight === edgeFadeRef.current.showRight
    ) {
      return;
    }

    edgeFadeRef.current = next;
    setShowLeftFade(next.showLeft);
    setShowRightFade(next.showRight);
  }, []);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      scrollXRef.current = event.nativeEvent.contentOffset.x;
      contentWidthRef.current = event.nativeEvent.contentSize.width;
      viewportWidthRef.current = event.nativeEvent.layoutMeasurement.width;
      syncEdgeFades();
    },
    [syncEdgeFades],
  );

  const handleContentSizeChange = useCallback(
    (contentWidth: number) => {
      contentWidthRef.current = contentWidth;
      syncEdgeFades();
    },
    [syncEdgeFades],
  );

  const handleLayout = useCallback(
    (width: number) => {
      viewportWidthRef.current = width;
      syncEdgeFades();
    },
    [syncEdgeFades],
  );

  return (
    <View style={styles.shell}>
      <ScrollView
        horizontal
        nestedScrollEnabled
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={contentContainerStyle}
        onContentSizeChange={handleContentSizeChange}
        onLayout={(event) => handleLayout(event.nativeEvent.layout.width)}
        onScroll={handleScroll}
      >
        {children}
      </ScrollView>
      <LinearGradient
        colors={[...carouselRightFadeColors]}
        end={{ x: 0, y: 0.5 }}
        locations={[...carouselRightFadeLocations]}
        pointerEvents="none"
        start={{ x: 1, y: 0.5 }}
        style={[styles.leftFade, showLeftFade ? styles.edgeFadeVisible : styles.edgeFadeHidden]}
      />
      <LinearGradient
        colors={[...carouselRightFadeColors]}
        end={{ x: 1, y: 0.5 }}
        locations={[...carouselRightFadeLocations]}
        pointerEvents="none"
        start={{ x: 0, y: 0.5 }}
        style={[styles.rightFade, showRightFade ? styles.edgeFadeVisible : styles.edgeFadeHidden]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    position: 'relative',
  },
  leftFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: layout.carouselRightFadeWidth,
  },
  rightFade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: layout.carouselRightFadeWidth,
  },
  edgeFadeVisible: {
    opacity: 1,
  },
  edgeFadeHidden: {
    opacity: 0,
  },
});
