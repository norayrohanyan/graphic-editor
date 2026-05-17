import { useState } from 'react';
import { PropertiesPanel } from './PropertiesPanel/PropertiesPanel';
import { LayersPanel } from './LayersPanel/LayersPanel';
import * as S from './styles';

type Tab = 'properties' | 'layers';

export function RightPanel() {
  const [tab, setTab] = useState<Tab>('properties');

  return (
    <S.Panel>
      <S.Tabs>
        <S.Tab $active={tab === 'properties'} onClick={() => setTab('properties')}>
          Properties
        </S.Tab>
        <S.Tab $active={tab === 'layers'} onClick={() => setTab('layers')}>
          Layers
        </S.Tab>
      </S.Tabs>
      <S.TabBody>
        {tab === 'properties' && <PropertiesPanel />}
        {tab === 'layers' && <LayersPanel />}
      </S.TabBody>
    </S.Panel>
  );
}
