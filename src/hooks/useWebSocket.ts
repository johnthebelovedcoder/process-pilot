"use client"

import * as React from "react"

interface WebSocketData {
  [key: string]: any
}

interface UseWebSocketOptions {
  onMessage?: (data: WebSocketData) => void
  onOpen?: () => void
  onClose?: () => void
  onError?: (error: Event) => void
}

export function useWebSocket(
  url: string, 
  options: UseWebSocketOptions = {}
) {
  const [ws, setWs] = React.useState<WebSocket | null>(null)
  const [isConnected, setIsConnected] = React.useState(false)
  const [data, setData] = React.useState<WebSocketData | null>(null)

  React.useEffect(() => {
    if (!url) return

    const websocket = new WebSocket(url)
    
    websocket.onopen = () => {
      setIsConnected(true)
      if (options.onOpen) {
        options.onOpen()
      }
    }
    
    websocket.onmessage = (event) => {
      try {
        const parsedData = JSON.parse(event.data)
        setData(parsedData)
        if (options.onMessage) {
          options.onMessage(parsedData)
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error)
      }
    }
    
    websocket.onclose = () => {
      setIsConnected(false)
      if (options.onClose) {
        options.onClose()
      }
    }
    
    websocket.onerror = (error) => {
      console.error('WebSocket error:', error)
      if (options.onError) {
        options.onError(error)
      }
    }
    
    setWs(websocket)
    
    return () => {
      websocket.close()
    }
  }, [url])

  const sendMessage = React.useCallback((message: string | object) => {
    if (ws && isConnected) {
      const messageString = typeof message === 'string' ? message : JSON.stringify(message)
      ws.send(messageString)
    }
  }, [ws, isConnected])

  return {
    ws,
    isConnected,
    data,
    sendMessage
  }
}