// BPMN 2.0 Generator
// Generates BPMN-compliant diagrams for business processes

export interface BPMNElement {
  id: string
  type: 'startEvent' | 'endEvent' | 'task' | 'gateway' | 'subProcess' | 'dataObject' | 'pool' | 'lane'
  name: string
  x: number
  y: number
  width?: number
  height?: number
  connections?: string[]
}

export interface BPMNProcess {
  id: string
  name: string
  elements: BPMNElement[]
  flows: Array<{
    id: string
    source: string
    target: string
    label?: string
    type?: 'sequence' | 'message' | 'association'
  }>
  pools?: Array<{
    id: string
    name: string
    lanes: Array<{
      id: string
      name: string
      elements: string[]
    }>
  }>
}

export class BPMNGenerator {
  private process: BPMNProcess

  constructor(processName: string) {
    this.process = {
      id: `process_${Date.now()}`,
      name: processName,
      elements: [],
      flows: []
    }
  }

  addStartEvent(name: string, x: number, y: number): string {
    const id = `start_${Date.now()}`
    this.process.elements.push({
      id,
      type: 'startEvent',
      name,
      x,
      y,
      width: 36,
      height: 36
    })
    return id
  }

  addEndEvent(name: string, x: number, y: number): string {
    const id = `end_${Date.now()}`
    this.process.elements.push({
      id,
      type: 'endEvent',
      name,
      x,
      y,
      width: 36,
      height: 36
    })
    return id
  }

  addTask(name: string, x: number, y: number): string {
    const id = `task_${Date.now()}`
    this.process.elements.push({
      id,
      type: 'task',
      name,
      x,
      y,
      width: 100,
      height: 80
    })
    return id
  }

  addGateway(name: string, x: number, y: number): string {
    const id = `gateway_${Date.now()}`
    this.process.elements.push({
      id,
      type: 'gateway',
      name,
      x,
      y,
      width: 50,
      height: 50
    })
    return id
  }

  addFlow(source: string, target: string, label?: string): void {
    this.process.flows.push({
      id: `flow_${Date.now()}`,
      source,
      target,
      label,
      type: 'sequence'
    })
  }

  generateBPMNXML(): string {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
                  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
                  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
                  xmlns:di="http://www.omg.org/spec/DD/20100524/DI"
                  id="Definitions_${Date.now()}"
                  targetNamespace="http://processpilot.ai/bpmn">
  <bpmn:process id="${this.process.id}" name="${this.process.name}" isExecutable="true">
    ${this.generateElements()}
    ${this.generateFlows()}
  </bpmn:process>
  ${this.generateDiagram()}
</bpmn:definitions>`
    return xml
  }

  private generateElements(): string {
    return this.process.elements.map(element => {
      switch (element.type) {
        case 'startEvent':
          return `<bpmn:startEvent id="${element.id}" name="${element.name}"/>`
        case 'endEvent':
          return `<bpmn:endEvent id="${element.id}" name="${element.name}"/>`
        case 'task':
          return `<bpmn:task id="${element.id}" name="${element.name}"/>`
        case 'gateway':
          return `<bpmn:exclusiveGateway id="${element.id}" name="${element.name}"/>`
        default:
          return ''
      }
    }).join('\n    ')
  }

  private generateFlows(): string {
    return this.process.flows.map(flow => 
      `<bpmn:sequenceFlow id="${flow.id}" sourceRef="${flow.source}" targetRef="${flow.target}" ${flow.label ? `name="${flow.label}"` : ''}/>`
    ).join('\n    ')
  }

  private generateDiagram(): string {
    return `<bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="${this.process.id}">
      ${this.generateShapes()}
      ${this.generateEdges()}
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>`
  }

  private generateShapes(): string {
    return this.process.elements.map(element => 
      `<bpmndi:BPMNShape id="${element.id}_di" bpmnElement="${element.id}">
        <dc:Bounds x="${element.x}" y="${element.y}" width="${element.width || 36}" height="${element.height || 36}" />
      </bpmndi:BPMNShape>`
    ).join('\n      ')
  }

  private generateEdges(): string {
    return this.process.flows.map(flow => {
      const source = this.process.elements.find(e => e.id === flow.source)
      const target = this.process.elements.find(e => e.id === flow.target)
      if (!source || !target) return ''
      
      return `<bpmndi:BPMNEdge id="${flow.id}_di" bpmnElement="${flow.id}">
        <di:waypoint x="${source.x + (source.width || 36) / 2}" y="${source.y + (source.height || 36) / 2}" />
        <di:waypoint x="${target.x + (target.width || 36) / 2}" y="${target.y + (target.height || 36) / 2}" />
      </bpmndi:BPMNEdge>`
    }).join('\n      ')
  }

  getProcess(): BPMNProcess {
    return this.process
  }
}

// Sample process generator for common business processes
export function generateSampleBPMNProcess(processType: string): BPMNProcess {
  const generator = new BPMNGenerator(processType)
  
  switch (processType) {
    case 'Invoice Approval':
      const start = generator.addStartEvent('Invoice Received', 50, 150)
      const validate = generator.addTask('Validate Invoice', 200, 130)
      const checkAmount = generator.addGateway('Amount > $1000?', 350, 140)
      const autoApprove = generator.addTask('Auto-Approve', 500, 80)
      const manualReview = generator.addTask('Manual Review', 500, 200)
      const approve = generator.addTask('Process Payment', 650, 130)
      const end = generator.addEndEvent('Invoice Processed', 800, 150)
      
      generator.addFlow(start, validate)
      generator.addFlow(validate, checkAmount)
      generator.addFlow(checkAmount, autoApprove, 'No')
      generator.addFlow(checkAmount, manualReview, 'Yes')
      generator.addFlow(autoApprove, approve)
      generator.addFlow(manualReview, approve)
      generator.addFlow(approve, end)
      break
      
    case 'Employee Onboarding':
      const empStart = generator.addStartEvent('New Hire', 50, 150)
      const createAccount = generator.addTask('Create Accounts', 200, 130)
      const equipment = generator.addTask('Setup Equipment', 350, 80)
      const training = generator.addTask('Schedule Training', 350, 180)
      const orientation = generator.addTask('Orientation', 500, 130)
      const empEnd = generator.addEndEvent('Onboarding Complete', 650, 150)
      
      generator.addFlow(empStart, createAccount)
      generator.addFlow(createAccount, equipment)
      generator.addFlow(createAccount, training)
      generator.addFlow(equipment, orientation)
      generator.addFlow(training, orientation)
      generator.addFlow(orientation, empEnd)
      break
      
    default:
      // Generic process
      const genStart = generator.addStartEvent('Start', 50, 150)
      const task1 = generator.addTask('Task 1', 200, 130)
      const task2 = generator.addTask('Task 2', 350, 130)
      const genEnd = generator.addEndEvent('End', 500, 150)
      
      generator.addFlow(genStart, task1)
      generator.addFlow(task1, task2)
      generator.addFlow(task2, genEnd)
  }
  
  return generator.getProcess()
}