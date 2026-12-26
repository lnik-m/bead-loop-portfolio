import { useCallback, useRef } from 'react'
import Draggable from 'react-draggable'
import { ActionsMenu, TemplateViews } from 'widgets'
import { useProject } from 'features/project'
import { useActionsMenu } from 'features/actions-menu'
import { useCenterScroll } from 'shared/use-center-scroll'
import { Flex } from 'shared/ui'

export const ProjectArea = () => {
  const nodeRef = useRef(null)
  const areaRef = useRef<HTMLDivElement>(null)
  useCenterScroll(areaRef)

  const {
    project: { title, type, schema },
    project,
    updateProject
  } = useProject()
  const { scale, rotate, isMoving } = useActionsMenu()

  const toggleIsBeaded = useCallback(
    (row: number, column: number) => {
      schema[row][column] = {
        ...schema[row][column],
        isBeaded: !schema[row][column].isBeaded
      }
      updateProject({ ...project, schema })
    },
    [schema, updateProject, project]
  )
  return (
    <Flex
      column
      className="lg:col-span-2 bg-bead-loop-light-50 dark:bg-bead-loop-gray-20 lg:h-full rounded-2xl p-3 lg:p-4"
    >
      <Flex className="justify-between items-center">
        <p className="text-[18px] font-medium truncate min-w-0">{title}</p>
        <ActionsMenu />
      </Flex>
      <div
        ref={areaRef}
        className="flex overflow-scroll scroll-m-2 scr bg-white rounded-xl h-[60vh] lg:h-[calc(100vh-198px)] p-3 justify-center-safe items-center-safe"
        style={{ cursor: isMoving ? 'default' : 'crosshair' }}
      >
        <Draggable nodeRef={nodeRef} disabled={!isMoving}>
          <div ref={nodeRef}>
            <TemplateViews
              isProject
              schema={schema}
              type={type}
              className={`${scale} ${rotate} ${
                isMoving && 'hover:cursor-grab active:cursor-grabbing'
              }`}
              onClick={isMoving ? undefined : toggleIsBeaded}
            />
          </div>
        </Draggable>
      </div>
    </Flex>
  )
}
