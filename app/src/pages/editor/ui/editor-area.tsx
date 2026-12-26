import {
  IconBrush,
  IconBucketDroplet,
  IconEraser,
  IconArrowAutofitHeightFilled
} from '@tabler/icons-react'

import { type RefObject, useCallback, useRef } from 'react'
import Draggable from 'react-draggable'
import { ColorInput } from '@mantine/core'
import { ActionsMenu, TemplateViews } from 'widgets'
import { useActionsMenu } from 'features/actions-menu'
import { useEditor } from 'features/editor'
import { useCenterScroll } from 'shared/use-center-scroll'
import { Flex, ActionIcon } from 'shared/ui'
import { useI18n } from 'features/i18n'
import { getNewSchema } from './utils'

interface Props {
  schemaRef: RefObject<any>
}

export const EditorArea = ({ schemaRef }: Props) => {
  const { localize } = useI18n()
  const {
    template,
    updateTemplate,
    currentColor,
    updateColor,
    isEraser,
    erase,
    paint,
    isEditable,
    mode,
    changeMode
  } = useEditor()
  const { scale, rotate, isMoving } = useActionsMenu()
  const nodeRef = useRef(null)
  useCenterScroll(schemaRef)

  const changeBeadColor = useCallback(
    (row: number, column: number) => {
      if (!isEditable) return
      const { schema } = template
      const newSchema = getNewSchema({
        schema,
        row,
        column,
        mode,
        isEraser,
        currentColor
      })
      updateTemplate({ ...template, schema: newSchema })
    },
    [template, currentColor, updateTemplate, isEraser, isEditable, mode]
  )
  return (
    <Flex
      column
      className="lg:col-span-5 bg-bead-loop-light-50 dark:bg-bead-loop-gray-20 rounded-2xl p-3 lg:p-4"
    >
      <Flex className="flex-wrap lg:justify-between">
        <Flex className="max-lg:contents">
          <ActionIcon isActive={isEraser} onClick={erase}>
            <IconEraser />
          </ActionIcon>
          <ActionIcon isActive={!isEraser} onClick={paint}>
            <IconBrush />
          </ActionIcon>
          <ColorInput
            size="sm"
            className="max-w-40 lg:max-w-36 shrink-0"
            defaultValue={currentColor}
            onChangeEnd={updateColor}
            disabled={isEraser}
            disallowInput
          />
          <ActionIcon
            isActive={mode === 'byColor'}
            onClick={() => changeMode('byColor')}
            label={localize('dashboard.byColor')}
          >
            <IconBucketDroplet />
          </ActionIcon>
          <ActionIcon
            isActive={mode === 'byColumn'}
            onClick={() => changeMode('byColumn')}
            label={localize('dashboard.byColumn')}
          >
            <IconArrowAutofitHeightFilled />
          </ActionIcon>
          <ActionIcon
            isActive={mode === 'byRow'}
            onClick={() => changeMode('byRow')}
            label={localize('dashboard.byRow')}
          >
            <IconArrowAutofitHeightFilled
              style={{ transform: 'rotate(90deg)' }}
            />
          </ActionIcon>
        </Flex>
        <ActionsMenu />
      </Flex>
      <div
        ref={schemaRef}
        className="flex overflow-scroll scroll-m-2 scr bg-white rounded-xl h-[60vh] lg:h-[calc(100vh-198px)] p-3 justify-center-safe items-center-safe"
        style={{ cursor: isMoving ? 'default' : 'crosshair' }}
      >
        <Draggable nodeRef={nodeRef} disabled={!isMoving}>
          <div ref={nodeRef}>
            <TemplateViews
              isEditor
              schema={template.schema}
              type={template.type}
              className={`${scale} ${rotate} ${
                isMoving && 'hover:cursor-grab active:cursor-grabbing'
              }`}
              onClick={isMoving ? undefined : changeBeadColor}
            />
          </div>
        </Draggable>
      </div>
    </Flex>
  )
}
