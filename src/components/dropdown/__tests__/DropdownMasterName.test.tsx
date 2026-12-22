import React from 'react'
import { fireEvent, render } from '@testing-library/react-native'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Dropdown from '../Dropdown'

// Daftar asli memakai modal dan pengukuran layar; cukup render opsinya.
jest.mock('react-native-element-dropdown', () => {
  const { forwardRef } = jest.requireActual('react')
  const { Text } = jest.requireActual('react-native')
  return {
    Dropdown: forwardRef(function MockDropdown(props) {
      return props.data.map((item) => (
        <Text
          key={item[props.valueField]}
          testID={item[props.itemTestIDField]}
          onPress={() => props.onChange(item)}>
          {item[props.labelField]}
        </Text>
      ))
    }),
  }
})

const data = [
  { reason_id: 1, value: 'Low Stock' },
  { reason_id: 9, value: 'Others' },
  { reason_id: 5, value: 'Alasan Baru' },
]

const Form = ({ onChangeValue }) => {
  const { control } = useForm<any>({ defaultValues: {} })
  return (
    <Dropdown
      name='reason'
      control={control}
      data={data}
      labelField='value'
      valueField='reason_id'
      onChangeValue={onChangeValue}
    />
  )
}

describe('Dropdown master names', () => {
  it('shows localized options but returns the backend item', async () => {
    ;(useTranslation as jest.Mock).mockReturnValue({
      t: (key: string) => key,
      i18n: { language: 'ru' },
    })
    const onChangeValue = jest.fn()
    const { getByText, getByTestId } = await render(
      <Form onChangeValue={onChangeValue} />
    )
    expect(getByText('Низкий запас')).toBeTruthy()
    expect(getByText('Alasan Baru')).toBeTruthy()
    expect(getByTestId('Others')).toBeTruthy()

    await fireEvent.press(getByText('Прочее'))
    expect(onChangeValue).toHaveBeenCalledWith(data[1])
  })
})
