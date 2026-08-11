export interface SafeSwapPointDto {
  id: string;
  name: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
  latitude: number;
  longitude: number;
  isVerified: boolean;
}

export type MeetupLocationType = 'SELLER_SPOT' | 'NEUTRAL_CAFE' | 'SAFE_SWAP_POINT';
export type MeetupStatus = 'PROPOSED' | 'CONFIRMED' | 'REJECTED' | 'COMPLETED';

export interface MeetupDetails {
  date: string; // e.g. "2026-08-15"
  time: string; // e.g. "15:00"
  locationType: MeetupLocationType;
  locationName: string; // e.g. "FixIT Lab - SP Road" or "Starbucks Indiranagar"
  exactAddress?: string; // Revealed ONLY after confirmation
  status: MeetupStatus;
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  isMandatory: boolean;
}

export const CATEGORY_TESTING_CHECKLISTS: Record<string, ChecklistItem[]> = {
  CPU: [
    {
      id: 'cpu_sn_check',
      title: 'Verify Serial Number',
      description: 'Match CPU IHS serial number & batch code against GST invoice & listing photo.',
      isMandatory: true,
    },
    {
      id: 'cpu_pin_inspection',
      title: 'Inspect Pins / LGA Socket',
      description: 'Check CPU pins or motherboard LGA socket pins for bends, misalignments, or burn marks under bright light.',
      isMandatory: true,
    },
    {
      id: 'cpu_post_boot',
      title: 'Boot to POST / BIOS Screen',
      description: 'Power on test bench and verify CPU model name, core count, and base clock frequency in BIOS.',
      isMandatory: true,
    },
    {
      id: 'cpu_stress_test',
      title: 'Run 5-Minute Stress Test',
      description: 'Execute Cinebench or Prime95 for 5 minutes. Verify temperatures remain below 85°C with no thermal throttling or crashes.',
      isMandatory: true,
    },
  ],
  GPU: [
    {
      id: 'gpu_sn_seal_check',
      title: 'Verify Serial Number & Warranty Seal',
      description: 'Ensure serial number sticker on backplate matches invoice. Check screw tamper seal sticker.',
      isMandatory: true,
    },
    {
      id: 'gpu_physical_check',
      title: 'Inspect PCIe Slot & Power Connectors',
      description: 'Examine PCIe gold fingers for scratches/cracks. Inspect 8-pin or 12VHPWR power connectors for melt marks.',
      isMandatory: true,
    },
    {
      id: 'gpu_display_output',
      title: 'Check All Video Output Ports',
      description: 'Connect HDMI and DisplayPort outputs to monitor. Verify display output rendering at native resolution.',
      isMandatory: true,
    },
    {
      id: 'gpu_furmark_test',
      title: 'Run 5-Minute FurMark Stress Test',
      description: 'Run FurMark at 1080p/4K for 5 minutes. Check GPU core temp (<75°C), Hotspot temp (<90°C), and fan noise.',
      isMandatory: true,
    },
  ],
  STORAGE: [
    {
      id: 'ssd_sn_check',
      title: 'Verify SSD Serial Number',
      description: 'Verify SSD label serial number against invoice and box.',
      isMandatory: true,
    },
    {
      id: 'ssd_crystaldisk_health',
      title: 'CrystalDiskInfo SMART Health Check',
      description: 'Run CrystalDiskInfo. Verify health status is "GOOD 100%" (or >85%) and inspect Total Bytes Written (TBW).',
      isMandatory: true,
    },
    {
      id: 'ssd_read_write_test',
      title: 'Run CrystalDiskMark Speed Test',
      description: 'Execute 1GB read/write benchmark to verify NVMe/SATA rated speeds.',
      isMandatory: false,
    },
  ],
  DEFAULT: [
    {
      id: 'gen_sn_check',
      title: 'Verify Serial Number',
      description: 'Verify serial number on item against invoice and listing photo.',
      isMandatory: true,
    },
    {
      id: 'gen_boot_test',
      title: 'On-Site Functional Test',
      description: 'Power on and test basic component functionality on POST bench or test rig.',
      isMandatory: true,
    },
  ],
};
