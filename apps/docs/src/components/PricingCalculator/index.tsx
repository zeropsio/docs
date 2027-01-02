import React from 'react';
import './calculator.css';
import jsPDF from 'jspdf';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { toCents } from './cents';

type ResourcesType = {
  cpu: number;
  cpuType: 'shared' | 'dedicated';
  ram: number;
  disk: number;
  storage: number;
  ipv4_addr: number;
  backup: number;
  buildTime: number;
  egress: number;
  core: 'lightweight' | 'serious';
};

type Service = {
  id: string;
  name: string;
  nodes: number;
  cpu: number;
  cpuType: 'shared' | 'dedicated';
  ram: number;
  disk: number;
};

/** A number with a button on each side of it. */
function Stepper({
  name,
  value,
  lowest,
  step,
  onStep,
  onType,
}: {
  name: string;
  value: number;
  lowest: number;
  step?: number;
  onStep: (by: number) => void;
  onType: (value: string) => void;
}) {
  const atLowest = value <= lowest;
  return (
    <div className="z-stepper">
      {/* At its lowest value the button stays where the keyboard finds it and says that it does nothing */}
      <button
        type="button"
        className="z-square"
        aria-label={`Decrease ${name}`}
        aria-disabled={atLowest}
        onClick={() => !atLowest && onStep(-1)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9" /></svg>
      </button>
      <input
        type="number"
        className="z-field z-stepper__value"
        aria-label={name}
        value={value}
        onChange={(e) => onType(e.target.value)}
        min={lowest}
        step={step}
      />
      <button
        type="button"
        className="z-square"
        aria-label={`Increase ${name}`}
        onClick={() => onStep(1)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9" /></svg>
      </button>
    </div>
  );
}

function PricingCalculatorContent() {
  const [services, setServices] = React.useState<Service[]>([]);
  const servicesGroup = React.useRef<HTMLElement>(null);
  const removedAt = React.useRef<number | null>(null);
  const [resources, setResources] = React.useState<ResourcesType>({
    cpu: 1,
    cpuType: 'shared',
    ram: 0.125,
    disk: 1,
    storage: 0,
    ipv4_addr: 0,
    backup: 0,
    buildTime: 0,
    egress: 0,
    core: 'lightweight',
  });

  // Load saved data when component mounts
  React.useEffect(() => {
    try {
      const savedServices = localStorage.getItem('zerops-calculator-services');
      const savedResources = localStorage.getItem('zerops-calculator-resources');

      if (savedServices) {
        setServices(JSON.parse(savedServices));
      }

      if (savedResources) {
        setResources(JSON.parse(savedResources));
      }
    } catch (error) {
      console.warn('Failed to load saved calculator data:', error);
    }
  }, []);

  // Save data when it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('zerops-calculator-services', JSON.stringify(services));
    } catch (error) {
      console.warn('Failed to save services data:', error);
    }
  }, [services]);

  React.useEffect(() => {
    try {
      localStorage.setItem('zerops-calculator-resources', JSON.stringify(resources));
    } catch (error) {
      console.warn('Failed to save resources data:', error);
    }
  }, [resources]);

  const clearAll = () => {
    setServices([]);
    setResources({
      cpu: 1,
      cpuType: 'shared',
      ram: 0.125,
      disk: 1,
      storage: 0,
      ipv4_addr: 0,
      backup: 0,
      buildTime: 0,
      egress: 0,
      core: 'lightweight',
    });
  };

  const price = {
    cpu: resources.cpuType === 'shared' ? 0.6 : 6,
    ram: 3,
    disk: 0.1,
    storage: 0.02,
    ipv4_addr: 3,
    backup: 0.1,
    buildTime: 0.033,
    egress: 0.02,
    core: resources.core === 'lightweight' ? 0.0 : 10.0,
  };

  const handleAdjust = (name: keyof ResourcesType, amount: number) => {
    setResources((prev) => ({
      ...prev,
      [name]: Math.max(0, Number(prev[name]) + amount),
    }));
  };

  const handleInputChange = (name: keyof ResourcesType, value: string) => {
    const numValue = Number(value);
    if (isNaN(numValue)) return;

    let formattedValue = numValue;
    if (['storage', 'backup', 'egress'].includes(name)) {
      formattedValue = Math.max(0, Math.round(numValue * 100) / 100);
    } else {
      formattedValue = Math.max(0, Math.round(numValue));
    }

    setResources(prev => ({
      ...prev,
      [name]: formattedValue,
    }));
  };

  const handleServiceAdjust = (serviceId: string, field: keyof Service, amount: number) => {
    setServices(prevServices =>
      prevServices.map(service => {
        if (service.id === serviceId) {
          const minValue = field === 'nodes' ? 1 :
                          field === 'ram' ? 0.125 :
                          field === 'disk' ? 1 : 1;
          const step = field === 'ram' ? 0.125 :
                      field === 'disk' ? 0.5 : 1;
          const newValue = Math.max(minValue, service[field] as number + amount * step);
          return { ...service, [field]: newValue };
        }
        return service;
      })
    );
  };

  const handleServiceTypeChange = (serviceId: string, cpuType: 'shared' | 'dedicated') => {
    setServices(prevServices =>
      prevServices.map(service =>
        service.id === serviceId ? { ...service, cpuType } : service
      )
    );
  };

  const handleServiceNameChange = (serviceId: string, newName: string) => {
    setServices(prevServices =>
      prevServices.map(service =>
        service.id === serviceId ? { ...service, name: newName } : service
      )
    );
  };

  const removeService = (serviceId: string) => {
    removedAt.current = services.findIndex((service) => service.id === serviceId);
    setServices(prevServices => prevServices.filter(service => service.id !== serviceId));
  };

  // After a service is removed, focus goes on to the next service's Remove, to the previous one's after the last, and to Add Service when none is left.
  // The button then comes into view by its own scroll margin, which keeps it clear of the bars at the top.
  React.useEffect(() => {
    const at = removedAt.current;
    if (at === null) return;
    removedAt.current = null;
    const group = servicesGroup.current;
    if (!group) return;
    const removes = group.querySelectorAll<HTMLButtonElement>('[data-remove]');
    const next = removes[at] ?? removes[at - 1] ?? group.querySelector<HTMLButtonElement>('[data-add]');
    if (!next) return;
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
  }, [services]);

  const addService = () => {
    // A service added after one was removed never takes the id of one that is still there
    const next = services.reduce((highest, service) => Math.max(highest, Number(service.id.split('-')[1]) || 0), 0) + 1;
    const newService: Service = {
      id: `service-${next}`,
      name: `Service ${next}`,
      nodes: 1,
      cpu: 1,
      cpuType: 'shared',
      ram: 0.125,
      disk: 1,
    };
    setServices([...services, newService]);
  };

  // What a service costs is what its row shows, in whole cents: the total adds these amounts, so it is their sum
  const calculateServiceCost = (service: Service) => {
    const cpuPrice = service.cpuType === 'shared' ? 0.6 : 6;
    return toCents(service.nodes * (
      service.cpu * cpuPrice +
      service.ram * price.ram +
      service.disk * price.disk
    ));
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const calculateTotal = () => {
    const servicesCost = services.reduce((total, service) => total + calculateServiceCost(service), 0);
    const additionalCost =
      resources.storage * price.storage +
      resources.ipv4_addr * price.ipv4_addr +
      resources.backup * price.backup +
      resources.buildTime * price.buildTime +
      resources.egress * price.egress +
      price.core;

    return formatNumber(servicesCost + additionalCost);
  };

  const handleServiceInputChange = (serviceId: string, field: keyof Service, value: string) => {
    const numValue = Number(value);
    if (isNaN(numValue)) return;

    setServices(prevServices =>
      prevServices.map(service => {
        if (service.id === serviceId) {
          const minValue = field === 'nodes' ? 1 :
                          field === 'ram' ? 0.125 :
                          field === 'disk' ? 1 : 1;

          const formattedValue = field === 'ram' || field === 'disk'
            ? Math.max(minValue, Math.round(numValue * 4) / 4)
            : Math.max(minValue, Math.round(numValue));

          return { ...service, [field]: formattedValue };
        }
        return service;
      })
    );
  };

const exportToPDF = () => {
  // Calculate individual resource costs
  const calculateResourceCosts = (service) => {
    const cpuPrice = service.cpuType === 'shared' ? 0.6 : 6;
    return {
      cpu: service.nodes * service.cpu * cpuPrice,
      ram: service.nodes * service.ram * price.ram,
      disk: service.nodes * service.disk * price.disk
    };
  };

  // Create new PDF document
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // Document dimensions
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 8;
  const contentWidth = pageWidth - (margin * 2);

  // Set up fonts - using standard fonts for compatibility
  doc.setFont("helvetica");

  // Color settings
  const primaryColor = [15, 42, 39]; // #0F2A27, the ink of the docs
  const grayBg = [236, 239, 243]; // #ECEFF3 in RGB
  const textColor = [51, 51, 51]; // #333333 in RGB
  const secondaryTextColor = [85, 85, 85]; // #555555 in RGB

  // Helper function for text
  const addText = (text, x, y, options = {}) => {
    const defaultOptions = {
      align: 'left',
      size: 10,
      style: 'normal',
      color: textColor
    };
    const opts = { ...defaultOptions, ...options };

    doc.setTextColor(...opts.color);
    doc.setFontSize(opts.size);

    if (opts.style === 'bold') {
      doc.setFont("helvetica", "bold");
    } else {
      doc.setFont("helvetica", "normal");
    }

    doc.text(text, x, y, { align: opts.align });
  };

  // Helper function for colored rectangles
  const addRect = (x, y, width, height, color) => {
    doc.setFillColor(...color);
    doc.rect(x, y, width, height, 'F');
  };

  // Helper for drawing lines
  const addLine = (x1, y1, x2, y2, color = [221, 221, 221]) => {
    doc.setDrawColor(...color);
    doc.setLineWidth(0.1);
    doc.line(x1, y1, x2, y2);
  };

  // Current position tracker
  let y = 20;

  // Header
  addRect(0, 0, pageWidth, 28, primaryColor);
  addText('Zerops Cost Estimate', margin, 12, {
    size: 16,
    style: 'bold',
    color: [255, 255, 255]
  });
  addText(`Generated on ${new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })}`, margin, 20, {
    size: 8,
    color: [255, 255, 255]
  });

  y = 32;

  // Project Configuration Section
  y += 4;
  addText('Project Configuration', margin, y, {
    size: 12,
    style: 'bold'
  });
  y += 8;
  addText(`Selected Plan: ${resources.core === 'lightweight' ? 'Lightweight' : 'Serious'}`,
    margin + 5, y);
  addText(`$${price.core.toFixed(2)}`, pageWidth - margin - 5, y, {
    align: 'right',
    style: 'bold'
  });

  y += 12;

  addText('Services', margin, y, {
    size: 12,
    style: 'bold'
  });
  y += 8;

  // Services Section
  services.forEach((service, index) => {
    const resourceCosts = calculateResourceCosts(service);

    // Add a page break if necessary
    if (y > 250) {
      doc.addPage();
      y = 20;
    }

    // Service header
    addText(service.name, margin, y, {
      size: 12,
      style: 'bold',
      color: primaryColor
    });

    y += 6;

    // CPU
    addText('CPU', margin + 5, y, { color: secondaryTextColor, size: 9 });
    addText(`(${service.cpu} ${service.cpuType}, ${service.nodes} nodes) @ $${service.cpuType === 'shared' ? '0.60' : '6.00'}/CPU = $${formatNumber(resourceCosts.cpu)}`,
      pageWidth - margin - 5, y, {
        align: 'right',
        color: secondaryTextColor,
        size: 9
      });

    y += 6;

    // RAM
    addText('RAM', margin + 5, y, { color: secondaryTextColor, size: 9 });
    addText(`(${service.ram}GB × ${service.nodes} nodes) @ $3.00/GB = $${formatNumber(resourceCosts.ram)}`,
      pageWidth - margin - 5, y, {
        align: 'right',
        color: secondaryTextColor,
        size: 9
      });

    y += 6;

    // Disk
    addText('Disk', margin + 5, y, { color: secondaryTextColor, size: 9 });
    addText(`(${service.disk}GB × ${service.nodes} nodes) @ $${price.disk.toFixed(2)}/GB = $${formatNumber(resourceCosts.disk)}`,
      pageWidth - margin - 5, y, {
        align: 'right',
        color: secondaryTextColor,
        size: 9
      });

    y += 6;

    addText('Total', margin + 5, y, {
        color: secondaryTextColor,
        size: 9,
        style: 'bold'
    });
    addText(`$${formatNumber(calculateServiceCost(service))}`, pageWidth - margin - 5, y, {
      align: 'right',
      size: 9,
      style: 'bold'
    });

    addLine(margin, y + 5, pageWidth - margin - 5, y + 5);

    y += 12;
  });

  y += 4

  // Additional Features Section
  if (resources.ipv4_addr > 0 || resources.storage > 0 || resources.backup > 0 ||
      resources.buildTime > 0 || resources.egress > 0) {

    // Add a page break if necessary
    if (y > 200) {
      doc.addPage();
      y = 20;
    }

    // Section background
    // Section title
    addText('Additional Features', margin, y, {
      size: 12,
      style: 'bold'
    });

    y += 8;

    if (resources.ipv4_addr > 0) {
      addText(`Dedicated IPv4 (${resources.ipv4_addr})`, margin + 5, y);
      addText(`$${formatNumber(resources.ipv4_addr * price.ipv4_addr)}`,
        pageWidth - margin - 5, y, { align: 'right' });
      y += 8;
    }

    if (resources.storage > 0) {
      addText(`Object Storage (${resources.storage} GB)`, margin + 5, y);
      addText(`$${formatNumber(resources.storage * price.storage)}`,
        pageWidth - margin - 5, y, { align: 'right' });
      y += 8;
    }

    if (resources.backup > 0) {
      addText(`Extra Backup Space (${resources.backup} GB)`, margin + 5, y);
      addText(`$${formatNumber(resources.backup * price.backup)}`,
        pageWidth - margin - 5, y, { align: 'right' });
      y += 8;
    }

    if (resources.buildTime > 0) {
      addText(`Extra Build Time (${resources.buildTime} hours)`, margin + 5, y);
      addText(`$${formatNumber(resources.buildTime * price.buildTime)}`,
        pageWidth - margin - 5, y, { align: 'right' });
      y += 8;
    }

    if (resources.egress > 0) {
      addText(`Extra Egress (${resources.egress} GB)`, margin + 5, y);
      addText(`$${formatNumber(resources.egress * price.egress)}`,
        pageWidth - margin - 5, y, { align: 'right' });
      y += 8;
    }
  }

  // Add a page break if necessary for the total
  if (y > 220) {
    doc.addPage();
    y = 20;
  }

  // Total section
  addRect(0, y, pageWidth, 20, primaryColor);
  addText('Total Monthly Cost', margin, y + 12, {
    size: 12,
    color: [255, 255, 255]
  });
  addText(`$${calculateTotal()}`, pageWidth - margin - 5, y + 12, {
    align: 'right',
    size: 14,
    style: 'bold',
    color: [255, 255, 255]
  });

  y += 30;

  // Footer
  addText('All prices are in USD and calculated for a 30-day period', margin, y, {
    size: 8,
    color: [102, 102, 102]
  });

  y += 5;

  addText('Resources are billed by the minute with hourly credit deduction based on actual usage',
    margin, y, { size: 8, color: [102, 102, 102] });

  // Save PDF
  doc.save('zerops-cost-estimate.pdf');
};

  const plans = [
    {
      id: 'lightweight' as const,
      name: 'Lightweight',
      price: '$0',
      text: 'Single-container core services with modest build hours, backup storage, and egress bandwidth included.',
      fits: 'Ideal for development and production projects that tolerate a few minutes of downtime.',
    },
    {
      id: 'serious' as const,
      name: 'Serious',
      price: '$10',
      text: 'Highly available core services with generous build hours, backup storage, and egress bandwidth included.',
      fits: 'Perfect for production workloads that mean business.',
    },
  ];

  return (
    <div className="z-calc">
      <div className="z-calc__plans" role="radiogroup" aria-labelledby="z-calc-core">
        <p className="z-label" id="z-calc-core">Project core</p>
        <div className="z-calc__options">
        {plans.map((plan) => (
          <label key={plan.id} className="z-calc__plan">
            <input
              type="radio"
              name="zerops-calculator-core"
              value={plan.id}
              checked={resources.core === plan.id}
              onChange={() => setResources(prev => ({ ...prev, core: plan.id }))}
            />
            <span className="z-calc__plan-name">{plan.name}</span>
            <span className="z-calc__plan-price">
              {plan.price}<span>/month</span>
            </span>
            <span className="z-calc__plan-text">
              {plan.text} <b>{plan.fits}</b>
            </span>
          </label>
        ))}
        </div>
      </div>

      <section className="z-calc__group" aria-label="Services" ref={servicesGroup}>
        <p className="z-label">Services</p>
        {services.map((service) => (
          <div key={service.id} className="z-calc__service">
            <div className="z-calc__service-head">
              <input
                type="text"
                className="z-field"
                aria-label="Service name"
                value={service.name}
                onChange={(e) => handleServiceNameChange(service.id, e.target.value)}
                placeholder="Service Name"
              />
              <button
                type="button"
                className="z-square"
                onClick={() => removeService(service.id)}
                data-remove
                aria-label={`Remove ${service.name || 'service'}`}
                title="Remove service"
              >
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
              </button>
            </div>

            <div className="z-calc__row">
              <span className="z-calc__name">Nodes</span>
              <Stepper
                name={`Nodes of ${service.name}`}
                value={service.nodes}
                lowest={1}
                step={1}
                onStep={(by) => handleServiceAdjust(service.id, 'nodes', by)}
                onType={(value) => handleServiceInputChange(service.id, 'nodes', value)}
              />
            </div>

            <div className="z-calc__row">
              <span className="z-calc__name">
                CPU
                <small>${service.cpuType === 'shared' ? '0.60' : '6.00'} / CPU / month</small>
              </span>
              <span className="z-calc__set">
                <select
                  className="z-field"
                  aria-label={`CPU type of ${service.name}`}
                  value={service.cpuType}
                  onChange={(e) => handleServiceTypeChange(service.id, e.target.value as 'shared' | 'dedicated')}
                >
                  <option value="shared">Shared</option>
                  <option value="dedicated">Dedicated</option>
                </select>
                <Stepper
                  name={`CPU of ${service.name}`}
                  value={service.cpu}
                  lowest={1}
                  step={1}
                  onStep={(by) => handleServiceAdjust(service.id, 'cpu', by)}
                  onType={(value) => handleServiceInputChange(service.id, 'cpu', value)}
                />
              </span>
            </div>

            <div className="z-calc__row">
              <span className="z-calc__name">
                RAM (GB)
                <small>${price.ram.toFixed(2)} / GB / month</small>
              </span>
              <Stepper
                name={`RAM of ${service.name} in GB`}
                value={service.ram}
                lowest={0.125}
                step={0.125}
                onStep={(by) => handleServiceAdjust(service.id, 'ram', by)}
                onType={(value) => handleServiceInputChange(service.id, 'ram', value)}
              />
            </div>

            <div className="z-calc__row">
              <span className="z-calc__name">
                Disk (GB)
                <small>${price.disk.toFixed(2)} / GB / month</small>
              </span>
              <Stepper
                name={`Disk of ${service.name} in GB`}
                value={service.disk}
                lowest={1}
                step={0.5}
                onStep={(by) => handleServiceAdjust(service.id, 'disk', by)}
                onType={(value) => handleServiceInputChange(service.id, 'disk', value)}
              />
            </div>

            <div className="z-calc__row z-calc__row--sum">
              <span className="z-calc__name">Resources</span>
              <span className="z-calc__sum">
                ${formatNumber(calculateServiceCost(service))}<span>/month</span>
              </span>
              <small>Nodes: {service.nodes} | RAM: {service.ram}GB | Disk: {service.disk}GB</small>
            </div>
          </div>
        ))}
        <div className="z-calc__tools">
          <button type="button" className="z-button" onClick={addService} data-add>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9" /></svg>
            Add Service
          </button>
          <button type="button" className="z-button z-button--quiet" onClick={clearAll}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4.5h11M6 4.5V3a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v1.5M4 4.5l.6 8.1a1 1 0 0 0 1 .9h4.8a1 1 0 0 0 1-.9l.6-8.1" /></svg>
            Clear All
          </button>
        </div>
      </section>

      <section className="z-calc__group" aria-label="Additional Features">
        <p className="z-label">Additional Features</p>

        <div className="z-calc__row">
          <span className="z-calc__name">
            Unique IPv4 Addresses
            <small>${price.ipv4_addr.toFixed(2)} / address / month</small>
          </span>
          <Stepper
            name="Unique IPv4 Addresses"
            value={resources.ipv4_addr}
            lowest={0}
            onStep={(by) => handleAdjust('ipv4_addr', by)}
            onType={(value) => handleInputChange('ipv4_addr', value)}
          />
        </div>

        <div className="z-calc__row">
          <span className="z-calc__name">
            Object Storage (GB)
            <small>${price.storage.toFixed(2)} / GB / month</small>
          </span>
          <Stepper
            name="Object Storage in GB"
            value={resources.storage}
            lowest={0}
            onStep={(by) => handleAdjust('storage', by)}
            onType={(value) => handleInputChange('storage', value)}
          />
        </div>
      </section>

      <section className="z-calc__group" aria-label="Additional Costs">
        <p className="z-label">Additional Costs</p>

        <div className="z-calc__row">
          <span className="z-calc__name">
            Backup Space (GB)
            <small>$0.50 per 5GB</small>
          </span>
          <Stepper
            name="Backup Space in GB"
            value={resources.backup}
            lowest={0}
            onStep={(by) => handleAdjust('backup', by)}
            onType={(value) => handleInputChange('backup', value)}
          />
        </div>

        <div className="z-calc__row">
          <span className="z-calc__name">
            Build Time (hours)
            <small>$0.50 per 15 hours</small>
          </span>
          <Stepper
            name="Build Time in hours"
            value={resources.buildTime}
            lowest={0}
            onStep={(by) => handleAdjust('buildTime', by)}
            onType={(value) => handleInputChange('buildTime', value)}
          />
        </div>

        <div className="z-calc__row">
          <span className="z-calc__name">
            Egress Traffic (GB)
            <small>$0.02 per 1GB</small>
          </span>
          <Stepper
            name="Egress Traffic in GB"
            value={resources.egress}
            lowest={0}
            onStep={(by) => handleAdjust('egress', by)}
            onType={(value) => handleInputChange('egress', value)}
          />
        </div>
      </section>

      <div className="z-calc__total">
        <p>
          <span className="z-label">Total Monthly Cost</span>
          <output className="z-calc__amount" aria-live="polite">
            ${calculateTotal()}<span>/month</span>
          </output>
        </p>
        <button type="button" className="z-button" onClick={exportToPDF}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10v2.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V10M5 7l3 3 3-3M8 10V2.5" /></svg>
          Export as PDF
        </button>
      </div>
    </div>
  );
}

export default function PricingCalculator() {
  return (
    <BrowserOnly>
      {() => <PricingCalculatorContent />}
    </BrowserOnly>
  );
}