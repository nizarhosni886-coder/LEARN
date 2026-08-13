/** Validate Qt Designer .ui XML without running Qt. */
export interface QtUiTestCase {
  id: string;
  name: string;
  type: 'ui_xml_contains' | 'ui_has_widget' | 'ui_layout_valid' | 'ui_signal_slot_present';
  expected: string;
  hidden?: boolean;
}

export interface QtValidationResult {
  id: string;
  name: string;
  passed: boolean;
  expected?: string;
  actual?: string;
  error?: string;
  hidden?: boolean;
}

function parseUiXml(xml: string): Document {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, 'text/xml');
  const err = doc.querySelector('parsererror');
  if (err) throw new Error('XML .ui invalide');
  return doc;
}

export function validateQtUi(xml: string, tests: QtUiTestCase[]): QtValidationResult[] {
  let doc: Document;
  try {
    doc = parseUiXml(xml);
  } catch (e) {
    return tests.map((t) => ({
      id: t.id,
      name: t.name,
      passed: false,
      error: e instanceof Error ? e.message : 'Parse error',
      hidden: t.hidden,
    }));
  }

  const raw = xml;
  const widgets = doc.querySelectorAll('widget');
  const layouts = doc.querySelectorAll('layout');
  const connections = doc.querySelectorAll('connection');

  return tests.map((t) => {
    switch (t.type) {
      case 'ui_xml_contains': {
        const passed = raw.includes(t.expected);
        return { id: t.id, name: t.name, passed, expected: t.expected, actual: passed ? 'trouvé' : 'absent', hidden: t.hidden };
      }
      case 'ui_has_widget': {
        const passed = Array.from(widgets).some((w) => w.getAttribute('class') === t.expected || w.getAttribute('name') === t.expected);
        return { id: t.id, name: t.name, passed, expected: t.expected, hidden: t.hidden };
      }
      case 'ui_layout_valid': {
        const passed = layouts.length > 0;
        return { id: t.id, name: t.name, passed, expected: 'layout présent', actual: `${layouts.length} layout(s)`, hidden: t.hidden };
      }
      case 'ui_signal_slot_present': {
        const passed = Array.from(connections).some((c) => {
          const signal = c.querySelector('signal')?.textContent ?? '';
          const slot = c.querySelector('slot')?.textContent ?? '';
          return `${signal}->${slot}`.includes(t.expected) || signal.includes(t.expected);
        });
        return { id: t.id, name: t.name, passed, expected: t.expected, hidden: t.hidden };
      }
      default:
        return { id: t.id, name: t.name, passed: false, error: 'Type de test inconnu', hidden: t.hidden };
    }
  });
}

export const QT_DESIGNER_INSTALL_URL = 'https://www.qt.io/download-open-source';

export const QT_STARTER_UI = `<?xml version="1.0" encoding="UTF-8"?>
<ui version="4.0">
 <class>MainWindow</class>
 <widget class="QWidget" name="MainWindow">
  <layout class="QVBoxLayout" name="verticalLayout">
   <item>
    <widget class="QPushButton" name="btnHello">
     <property name="text"><string>Hello Qt</string></property>
    </widget>
   </item>
  </layout>
 </widget>
</ui>`;
