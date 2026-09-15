"use client"
import React from "react"

interface Props {
  children: React.ReactNode
  label: string
}

interface TabsProps {
  children: React.ReactNode
  orientation?: "horizontal" | "vertical"
  defaultTab?: string
}

const Tabs: React.FC<TabsProps> = ({ children, orientation = "horizontal", defaultTab }) => {
  const [activeTab, setActiveTab] = React.useState(() => {
    if (defaultTab) return defaultTab
    return (children as React.ReactElement<Props>[])[0]?.props.label
  })

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>, newActiveTab: string) => {
    e.preventDefault()
    setActiveTab(newActiveTab)
  }

  const containerClass = orientation === "vertical" ? "flex gap-8" : "flex flex-col"

  const tabsContainerClass =
    orientation === "vertical"
      ? "flex flex-col gap-1 min-w-[200px] bg-neutral-100 rounded-2xl p-1.5 h-fit"
      : "inline-flex gap-1 bg-neutral-100 rounded-full p-1.5 w-fit"

  const contentClass = orientation === "vertical" ? "flex-1 py-2" : "py-8"

  return (
    <div className={containerClass}>
      <div className={tabsContainerClass}>
        {React.Children.map(children, (child, id) => {
          const tab = child as React.ReactElement<Props>
          if (tab?.props?.label) {
            const isActive = activeTab === tab.props.label

            const buttonClass =
              orientation === "vertical"
                ? `${
                    isActive
                      ? "bg-white text-primary font-medium shadow-sm"
                      : "text-neutral-500 hover:text-neutral-800"
                  } rounded-xl py-2.5 px-4 text-left transition-colors duration-200`
                : `${
                    isActive
                      ? "bg-white text-primary font-medium shadow-sm"
                      : "text-neutral-500 hover:text-neutral-800"
                  } rounded-full py-2 px-5 text-sm transition-colors duration-200`

            return (
              <button key={id} className={buttonClass} onClick={(e) => handleClick(e, tab.props.label)}>
                {tab.props.label}
              </button>
            )
          }
        })}
      </div>
      <div className={contentClass}>
        {React.Children.map(children, (child) => {
          if ((child as React.ReactElement<Props>)?.props.label === activeTab) {
            return (
              <div key={(child as React.ReactElement<Props>)?.props.label}>
                {(child as React.ReactElement<Props>)?.props.children}
              </div>
            )
          }
          return null
        })}
      </div>
    </div>
  )
}

const Tab: React.FC<Props> = ({ label, children }) => {
  return (
    <div className="hidden" data-label={label}>
      {children}
    </div>
  )
}

export { Tabs, Tab }