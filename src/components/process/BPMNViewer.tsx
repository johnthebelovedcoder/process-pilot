'use client'

import React, { useEffect, useRef } from 'react';
import BpmnJS from 'bpmn-js';
import 'bpmn-js/dist/assets/diagram-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn.css';

interface BPMNViewerProps {
  xml: string;
}

const BPMNViewer: React.FC<BPMNViewerProps> = ({ xml }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<BpmnJS | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      viewerRef.current = new BpmnJS({ container: containerRef.current });
      viewerRef.current.importXML(xml).catch(err => {
        console.error('BPMN import error', err);
      });
    }

    return () => {
      viewerRef.current?.destroy();
    };
  }, [xml]);

  return <div ref={containerRef} className="w-full h-full border rounded-md"></div>;
};

export default BPMNViewer;