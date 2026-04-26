'use client'; // ABSOLUTE RULE 1

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'; // ABSOLUTE RULE 2
import { Copy, Palette, Trash, Plus } from 'lucide-react'; // ABSOLUTE RULE 2
import { Button } from '@/components/ui/Button'; // ABSOLUTE RULE 2
import { Card } from '@/components/ui/Card'; // ABSOLUTE RULE 2
import { Input } from '@/components/ui/Input'; // ABSOLUTE RULE 2
import { Modal } from '@/components/ui/Modal'; // ABSOLUTE RULE 2
import { Badge } from '@/components/ui/Badge'; // ABSOLUTE RULE 2 (Badge not used in final version to save lines, but allowed)
import { tokens } from '@/styles/tokens'; // ABSOLUTE RULE 2

// ABSOLUTE RULE 3: All utility functions must be defined INSIDE this file

// Helper to convert HEX to RGB
const hexToRgb = (hex: string) => {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  hex = hex.replace(shorthandRegex, function(m, r, g, b) {
    return r + r + g + g + b + b;
  });
}