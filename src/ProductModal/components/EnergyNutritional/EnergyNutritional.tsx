import { FC, Fragment, useCallback, useMemo } from 'react'

import { TextView } from '$app/ui'
import { theme } from '$app/constants'

import styles from './EnergyNutritional.module.scss'

const DAILY = {
  PROT: 80,
  FATS: 60,
  CARB: 80,
}

interface IProps {
  cal: string
  prot: string
  fats: string
  carb: string
}

export const EnergyNutritional: FC<IProps> = ({ cal, prot, fats, carb }) => {
  const DATA = useMemo(() => {
    return [
      { title: 'Жиры', valueDay: DAILY.FATS, weight: fats },
      { title: 'Белки', valueDay: DAILY.PROT, weight: prot },
      { title: 'Углеводы', valueDay: DAILY.CARB, weight: carb },
    ]
  }, [fats, prot, carb])

  const renderData = useCallback(() => {
    return DATA.map((item, i, array) => {
      const numericValue = item.weight
        ? parseFloat(String(item.weight).replace(',', '.').split(' ')[0])
        : 1
      const percent = Math.ceil((100 * numericValue) / item.valueDay)

      if (!item.weight) return

      return (
        <Fragment key={i}>
          <div className={styles.wrapRow}>
            <TextView ml={2} textStyle={'14-700'}>
              {item.title}
            </TextView>
            <div className={styles.wrapValue}>
              <TextView
                textStyle={'14-700'}
                style={{ flex: 1 }}
                numberOfLines={1}
              >{`${item.weight} г`}</TextView>
              <div className={styles.wrapPercent}>
                {!!percent && (
                  <TextView numberOfLines={1} textStyle={'14-700'}>{`${percent} %`}</TextView>
                )}
              </div>
            </div>
          </div>
          {i < array.length - 1 && <div className={styles.decoration} />}
        </Fragment>
      )
    })
  }, [carb, prot, fats])

  if (!cal) return null

  return (
    <div className={styles.outer}>
      <div className={styles.title}>
        <TextView ml={2} mr={2} textStyle={'20-900'} mb={4} lh={1.25}>
          Энергетическая
          <br />
          и пищевая ценность
        </TextView>
      </div>
      <div className={styles.decoration} />
      <div className={styles.wrapWeight}>
        <TextView ml={2} textStyle={'12-500'}>
          на 100 г продукта
        </TextView>
      </div>
      <div className={styles.wrapCal}>
        <TextView textStyle={'15-700'} style={{ width: '60%', paddingLeft: 2 }}>
          Калорийность
        </TextView>
        <TextView style={{ width: '40%' }} textStyle={'15-900'} numberOfLines={1}>
          {`${cal.split(' ')?.[0]} ккал`}
        </TextView>
      </div>
      <div className={styles.decoration2} />
      <div className={styles.containerDaily}>
        <div className={styles.empty} />
        <div className={styles.wrapDaily}>
          <TextView ml={5} textStyle={'12-500'}>
            Дневная норма %
          </TextView>
        </div>
      </div>
      <div className={styles.decoration} />
      {renderData()}
      <div className={styles.decoration2} />
      <div className={styles.wrapText}>
        <TextView textStyle={'12-500'} color={theme.gray}>
          Процент от суточной нормы показывает, какое количество питательных веществ в порции продукта приходится на суточный рацион. Значения усреднены и основаны на данных общих рекомендательных норм.
        </TextView>
      </div>
    </div>
  )
}
