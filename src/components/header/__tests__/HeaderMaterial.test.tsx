import React from 'react'
import { render } from '@testing-library/react-native'
import { useTranslation } from 'react-i18next'
import HeaderMaterial from '../HeaderMaterial'

describe('HeaderMaterial', () => {
  it('localizes only the activity row', async () => {
    ;(useTranslation as jest.Mock).mockReturnValue({
      t: (key: string) => key,
      i18n: { language: 'en' },
    })
    const { getByText } = await render(
      <HeaderMaterial
        items={[
          { label: 'label.activity', value: 'Rutin' },
          { label: 'label.vendor', value: 'Kampanye' },
        ]}
      />
    )
    expect(getByText('Routine Immunization')).toBeTruthy()
    expect(getByText('Kampanye')).toBeTruthy()
  })
})
