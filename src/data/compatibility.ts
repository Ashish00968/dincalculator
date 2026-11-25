export type BootSoleStandard =
  | 'gripwalk'
  | 'alpine'
  | 'gripwalk_c'
  | 'alpine_c'
  | 'touring'
  | 'wtr';

export type BindingToeStandard =
  | 'alpine_only'
  | 'gripwalk'
  | 'mnc_id'
  | 'junior_c'
  | 'pin_tech';

export interface CompatibilityResult {
  status: 'safe' | 'warning' | 'danger';
  hazard: boolean;
  requiresAdjustment: boolean;
  ruleKey: string;
}

export function evaluateCompatibility(
  bootType: BootSoleStandard | string,
  bindingType: BindingToeStandard | string
): CompatibilityResult {
  // Junior Type C boots (ISO 5355 C / ISO 23223 C)
  if (bootType === 'alpine_c') {
    if (bindingType === 'junior_c') {
      return { status: 'safe', hazard: false, requiresAdjustment: false, ruleKey: 'alpine_c_junior_c' };
    }
    if (bindingType === 'mnc_id') {
      return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'junior_c_adult_binding' };
    }
    return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'junior_c_adult_binding' };
  }

  if (bootType === 'gripwalk_c') {
    if (bindingType === 'junior_c') {
      return { status: 'warning', hazard: false, requiresAdjustment: true, ruleKey: 'gripwalk_c_junior_c' };
    }
    return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'junior_c_adult_binding' };
  }

  // Adult boots in Junior Type C binding -> strictly incompatible
  if (bindingType === 'junior_c') {
    return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'adult_boot_junior_c' };
  }

  // Adult GripWalk (ISO 23223 A)
  if (bootType === 'gripwalk') {
    if (bindingType === 'alpine_only') {
      return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'gripwalk_alpine_only' };
    }
    if (bindingType === 'gripwalk') {
      return { status: 'safe', hazard: false, requiresAdjustment: false, ruleKey: 'gripwalk_gripwalk' };
    }
    if (bindingType === 'mnc_id') {
      return { status: 'warning', hazard: false, requiresAdjustment: true, ruleKey: 'gripwalk_mnc_id' };
    }
    if (bindingType === 'pin_tech') {
      return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'gripwalk_pin_tech' };
    }
  }

  // Adult Standard Alpine (ISO 5355 A)
  if (bootType === 'alpine') {
    if (bindingType === 'alpine_only') {
      return { status: 'safe', hazard: false, requiresAdjustment: false, ruleKey: 'alpine_alpine_only' };
    }
    if (bindingType === 'gripwalk') {
      return { status: 'safe', hazard: false, requiresAdjustment: false, ruleKey: 'alpine_gripwalk' };
    }
    if (bindingType === 'mnc_id') {
      return { status: 'warning', hazard: false, requiresAdjustment: true, ruleKey: 'alpine_mnc_id' };
    }
    if (bindingType === 'pin_tech') {
      return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'alpine_pin_tech' };
    }
  }

  // Touring (ISO 9523)
  if (bootType === 'touring') {
    if (bindingType === 'alpine_only') {
      return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'touring_alpine_only' };
    }
    if (bindingType === 'gripwalk') {
      return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'touring_gripwalk' };
    }
    if (bindingType === 'mnc_id') {
      return { status: 'warning', hazard: false, requiresAdjustment: true, ruleKey: 'touring_mnc_id' };
    }
    if (bindingType === 'pin_tech') {
      return { status: 'safe', hazard: false, requiresAdjustment: false, ruleKey: 'touring_pin_tech' };
    }
  }

  // WTR (Walk-to-Ride)
  if (bootType === 'wtr') {
    if (bindingType === 'alpine_only') {
      return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'wtr_alpine_only' };
    }
    if (bindingType === 'gripwalk') {
      return { status: 'warning', hazard: false, requiresAdjustment: true, ruleKey: 'wtr_gripwalk' };
    }
    if (bindingType === 'mnc_id') {
      return { status: 'safe', hazard: false, requiresAdjustment: false, ruleKey: 'wtr_mnc_id' };
    }
    if (bindingType === 'pin_tech') {
      return { status: 'danger', hazard: true, requiresAdjustment: false, ruleKey: 'wtr_pin_tech' };
    }
  }

  return { status: 'warning', hazard: false, requiresAdjustment: true, ruleKey: 'unknown' };
}
