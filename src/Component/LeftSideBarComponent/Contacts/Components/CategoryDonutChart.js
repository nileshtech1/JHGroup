import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import {Canvas, Path, Skia} from '@shopify/react-native-skia';
import ContactStyle from '../../../../utils/Stylesheet/LeftSideBarComponentStyle/ContactsStyle';

const TAU = Math.PI * 2;

const polarToCartesian = (cx, cy, radius, angle) => ({
  x: cx + radius * Math.cos(angle),
  y: cy + radius * Math.sin(angle),
});

const createDonutPath = (cx, cy, outerRadius, innerRadius, start, end) => {
  const startOuter = polarToCartesian(cx, cy, outerRadius, start);
  const endOuter = polarToCartesian(cx, cy, outerRadius, end);
  const startInner = polarToCartesian(cx, cy, innerRadius, start);
  const endInner = polarToCartesian(cx, cy, innerRadius, end);
  const largeArcFlag = end - start > Math.PI ? 1 : 0;

  const pathData = [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
    `L ${endInner.x} ${endInner.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${startInner.x} ${startInner.y}`,
    'Z',
  ].join(' ');

  return Skia.Path.MakeFromSVGString(pathData);
};

const CategoryDonutChart = ({data, title = 'Contacts', total = 0}) => {
  const size = 164;
  const outerRadius = 74;
  const innerRadius = 44;
  const center = size / 2;

  const slices = useMemo(() => {
    const safeData = data?.length ? data : [{value: 1, color: '#4b5563'}];
    const sum = safeData.reduce((acc, item) => acc + (item.value || 0), 0) || 1;

    let startAngle = -Math.PI / 2;
    return safeData
      .map(item => {
        const sweep = ((item.value || 0) / sum) * TAU;
        const gap = 0.02;
        const from = startAngle + gap / 2;
        const to = startAngle + sweep - gap / 2;
        startAngle += sweep;

        return {
          color: item.color,
          path:
            sweep <= 0.03
              ? null
              : createDonutPath(
                  center,
                  center,
                  outerRadius,
                  innerRadius,
                  from,
                  to,
                ),
        };
      })
      .filter(slice => slice.path);
  }, [center, data]);

  return (
    <View style={ContactStyle.donutContainer}>
      <Canvas style={ContactStyle.donutCanvas}>
        {slices.map((slice, index) => (
          <Path key={index} path={slice.path} color={slice.color} />
        ))}
      </Canvas>
      <View style={ContactStyle.donutCenterOverlay}>
        <Text style={ContactStyle.donutCenterTitle}>{title}</Text>
        <Text style={ContactStyle.donutCenterValue}>{total}</Text>
      </View>
    </View>
  );
};

export default CategoryDonutChart;
