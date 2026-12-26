(function(){var i="ddsr.datasource",d=document,s=d.querySelector('style[data-tsm-bundle="'+i+'"]');if(!s){s=d.createElement('style');s.setAttribute('data-tsm-bundle',i);d.head.appendChild(s);}s.textContent=".ddsr-summary[data-v-f647545f]{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 12px;padding:8px 12px;border-bottom:1px solid var(--color-divider);font-family:var(--font-sans);font-size:var(--text-sm);color:var(--color-fg)}.ddsr-summary__dim[data-v-f647545f]{color:var(--color-dim)}.ddsr-summary__reload[data-v-f647545f]{margin-left:auto;font:inherit;padding:2px 10px;border:1px solid var(--color-outline);border-radius:var(--radius-md);background:var(--color-raised);color:var(--color-fg);cursor:pointer}.ddsr-summary__reload[data-v-f647545f]:hover{border-color:var(--color-accent)}.ddsr-summary__reload[data-v-f647545f]:disabled{opacity:.6;cursor:default}.ddsr-summary__problem[data-v-f647545f]{flex-basis:100%;margin:0;color:var(--color-err)}.ddsr-table[data-v-946b629d]{overflow-x:auto}table[data-v-946b629d]{border-collapse:collapse;width:100%;font-size:var(--text-sm)}th[data-v-946b629d],td[data-v-946b629d]{text-align:left;padding:4px 8px;border-bottom:1px solid var(--color-divider);white-space:nowrap;max-width:22rem;overflow:hidden;text-overflow:ellipsis}th[data-v-946b629d]{font-weight:600;color:var(--color-dim);background:var(--color-raised)}tbody tr[data-v-946b629d]{cursor:pointer}tbody tr[data-v-946b629d]:hover{background:var(--color-raised)}tr.selected[data-v-946b629d]{background:color-mix(in srgb,var(--color-accent) 22%,transparent)}.empty[data-v-946b629d]{color:var(--color-dim);font-style:italic}.ddsr-master-detail[data-v-d10f97aa]{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:12px;align-items:start}.detail[data-v-d10f97aa]{border-left:2px solid var(--color-divider);padding-left:12px;min-width:0}.hint[data-v-d10f97aa]{color:var(--color-dim);font-style:italic;padding:6px 0;font-size:var(--text-sm)}@media(max-width:900px){.ddsr-master-detail[data-v-d10f97aa]{grid-template-columns:1fr}.detail[data-v-d10f97aa]{border-left:0;padding-left:0}}.tab-bar[data-v-819bf8d9]{display:flex;gap:2px;border-bottom:1px solid var(--color-divider);margin-bottom:10px;flex-wrap:wrap}.tab-bar button[data-v-819bf8d9]{border:0;background:none;padding:6px 12px;font:inherit;font-size:var(--text-sm);color:var(--color-dim);cursor:pointer;border-bottom:2px solid transparent}.tab-bar button[data-v-819bf8d9]:hover{color:var(--color-fg)}.tab-bar button.active[data-v-819bf8d9]{color:var(--color-fg);border-bottom-color:var(--color-accent);font-weight:600}.ddsr-operate[data-v-fa50fed0]{display:grid;gap:10px;font-size:var(--text-sm)}.group h3[data-v-fa50fed0]{font-size:var(--text-xs);color:var(--color-dim);margin:0 0 4px;font-weight:600;text-transform:none}.call[data-v-fa50fed0]{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:4px}.call button[data-v-fa50fed0]{font:inherit;min-width:9rem;padding:3px 10px;border:1px solid var(--color-outline);border-radius:var(--radius-md);background:var(--color-raised);color:var(--color-fg);cursor:pointer;text-align:left}.call button[data-v-fa50fed0]:hover{border-color:var(--color-accent)}.call button[data-v-fa50fed0]:disabled{opacity:.6;cursor:default}.input[data-v-fa50fed0]{display:inline-flex;align-items:center;gap:4px;color:var(--color-dim)}.input input[type=number][data-v-fa50fed0],.input input[type=text][data-v-fa50fed0]{width:6.5rem;font:inherit;padding:2px 6px;border:1px solid var(--color-outline);border-radius:var(--radius-sm);background:var(--color-bg);color:var(--color-fg)}.result[data-v-fa50fed0]{border:1px solid var(--color-divider);border-radius:var(--radius-md);padding:6px 10px;background:var(--color-bg)}.result.failed[data-v-fa50fed0]{border-color:var(--color-err)}.status[data-v-fa50fed0]{color:var(--color-dim);margin-bottom:4px;word-break:break-all}pre[data-v-fa50fed0]{margin:0;font-family:var(--font-mono);font-size:var(--text-xs);max-height:16rem;overflow:auto;color:var(--color-fg)}.note[data-v-fa50fed0],.empty[data-v-fa50fed0]{color:var(--color-dim);font-style:italic}.ddsr-catalog[data-v-eeaa42a3]{padding:10px 12px;font-family:var(--font-sans);font-size:var(--text-base);color:var(--color-fg)}.ddsr-catalog[data-v-eeaa42a3] .uimodel-form-view,.ddsr-catalog[data-v-eeaa42a3] .uimodel-fields{display:grid;gap:6px}.ddsr-catalog[data-v-eeaa42a3] .uimodel-form-view label,.ddsr-catalog[data-v-eeaa42a3] .uimodel-widget label{color:var(--color-dim);font-size:var(--text-sm)}.ddsr-catalog[data-v-eeaa42a3] .uimodel-form-view input,.ddsr-catalog[data-v-eeaa42a3] .uimodel-form-view select,.ddsr-catalog[data-v-eeaa42a3] .uimodel-form-view textarea{font:inherit;font-size:var(--text-sm);padding:3px 6px;border:1px solid var(--color-outline);border-radius:var(--radius-sm);background:var(--color-bg);color:var(--color-fg);width:100%;max-width:32rem;box-sizing:border-box}.ddsr-preview[data-v-30183322]{display:flex;flex-direction:column;height:100%;min-height:0;overflow:auto;background:var(--color-pane)}\n";})();
import { BasicEFactory as Ge, BasicEPackage as Le, EPackageRegistry as P, BasicEClass as Be, BasicEAttribute as U, getEcorePackage as V, XMIResourceFactory as _e, URI as Ue, registerEcorePackage as Ee, EResourceSetImpl as ie, EcoreUtil as Ve } from "@emfts/core";
import { IBaseConnectionConfigurationImpl as qe, BaseDatasource as He } from "org.eclipse.daanse.board.app.lib.datasource.base";
import { defineComponent as x, computed as T, openBlock as p, createElementBlock as m, Fragment as I, createVNode as M, unref as c, createBlock as H, createCommentVNode as R, createElementVNode as k, toDisplayString as g, shallowRef as ee, ref as D, watch as K, inject as Y, renderList as N, normalizeClass as le, provide as ce, reactive as $e, withDirectives as he, vModelCheckbox as je, vModelDynamic as We, toRef as Qe } from "vue";
import { DSelect as Ke, DInput as j, DSwitch as ze } from "org.eclipse.daanse.board.app.ui.vue.controls";
import { useTranslation as _, useTemporaryStore as Je } from "org.eclipse.daanse.board.app.ui.vue.composables";
import { component as Ye } from "@eclipse-daanse/tsm";
import { loadUIModel as Xe, UimodelPackage as Ze, UimodelFactory as Ae, useModelTick as et, trackExpressionTick as tt, UIModelComposer as Se, TableViewComposer as nt, composerRegistryWith as at } from "org.eclipse.daanse.board.app.ui.vue.uimodel";
const ot = `<?xml version="1.0" encoding="UTF-8"?>
<ecore:EPackage xmi:version="2.0"
                xmlns:xmi="http://www.omg.org/XMI" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                xmlns:ecore="http://www.eclipse.org/emf/2002/Ecore" name="ddsrstore"
                nsURI="http://daanse-board-ddsr/datasource/ddsr" nsPrefix="ddsrstore">

    <eClassifiers xsi:type="ecore:EClass" name="IDdsrStoreConfiguration">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
            <details key="documentation" value="A DDSR broker's catalog, read through a REST connection to the broker's REST root: the contracts it knows, the providers and their implementations. Its operations become actions for rules."/>
        </eAnnotations>
        <eSuperTypes href="http://org.eclipse.daanse.board.app.lib.datasource.base#//IBaseConnectionConfiguration"/>

        <eStructuralFeatures xsi:type="ecore:EAttribute" name="connection" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
            <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
                <details key="documentation" value="The REST connection to the broker's REST root, e.g. http://localhost:8887/ddsr/rest."/>
            </eAnnotations>
        </eStructuralFeatures>
        <eStructuralFeatures xsi:type="ecore:EAttribute" name="catalogPath" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString" defaultValueLiteral="/catalog/">
            <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
                <details key="documentation" value="The path below the connection that answers the catalog."/>
            </eAnnotations>
        </eStructuralFeatures>
        <eStructuralFeatures xsi:type="ecore:EAttribute" name="pollingInterval" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt" lowerBound="0" defaultValueLiteral="30000">
            <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
                <details key="documentation" value="How often, in milliseconds, the catalog is read again while polling is on. Providers come and go; a reload updates the rule actions."/>
            </eAnnotations>
        </eStructuralFeatures>
        <eStructuralFeatures xsi:type="ecore:EAttribute" name="readImplementations" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString" defaultValueLiteral="">
            <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
                <details key="documentation" value="The implementations whose readings come with every read of the catalog: implementation ids, comma-separated, * standing for any characters. A reading is the answer of an operation binding that takes GET and no required parameter. Widgets find it under values.&lt;key&gt;, the key being the implementation id with every character other than a letter, a digit or _ made _. Empty reads none."/>
            </eAnnotations>
        </eStructuralFeatures>
        <eStructuralFeatures xsi:type="ecore:EAttribute" name="callBase" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString" defaultValueLiteral="">
            <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
                <details key="documentation" value="A relay every call to an implementation goes through - readings, rule actions and the preview's operate panel: the call goes to &lt;callBase&gt;&lt;host:port&gt;&lt;path&gt; instead of the host the catalog names, e.g. /runtime/ makes http://device.example:8090/devices/x into /runtime/device.example:8090/devices/x. A relative base is the page's own origin. Empty calls the catalog's hosts directly."/>
            </eAnnotations>
        </eStructuralFeatures>
    </eClassifiers>

    <eSubpackages href="http://org.eclipse.daanse.board.app.lib.datasource.base#/"/>

</ecore:EPackage>
`;
class y extends qe {
  // Feature ID Constants (eLiterals)
  static CONNECTION = 4;
  static CATALOG_PATH = 5;
  static POLLING_INTERVAL = 6;
  static READ_IMPLEMENTATIONS = 7;
  static CALL_BASE = 8;
  // Private fields
  _connection;
  _catalogPath = "/catalog/";
  _pollingInterval = 3e4;
  _readImplementations = "";
  _callBase = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return S.Literals.I_DDSR_STORE_CONFIGURATION;
  }
  // Getters and Setters
  get connection() {
    return this._connection;
  }
  set connection(e) {
    const n = this._connection;
    this._connection = e, this.eDeliver() && this.eNotify({
      getNotifier: () => this,
      getEventType: () => 1,
      // SET
      getFeature: () => this.eClass().getEStructuralFeature(y.CONNECTION),
      getOldValue: () => n,
      getNewValue: () => e,
      getPosition: () => -1,
      wasSet: () => !0,
      isTouch: () => !1,
      isReset: () => !1,
      getFeatureID: () => y.CONNECTION,
      merge: () => !1
    });
  }
  get catalogPath() {
    return this._catalogPath;
  }
  set catalogPath(e) {
    const n = this._catalogPath;
    this._catalogPath = e, this.eDeliver() && this.eNotify({
      getNotifier: () => this,
      getEventType: () => 1,
      // SET
      getFeature: () => this.eClass().getEStructuralFeature(y.CATALOG_PATH),
      getOldValue: () => n,
      getNewValue: () => e,
      getPosition: () => -1,
      wasSet: () => !0,
      isTouch: () => !1,
      isReset: () => !1,
      getFeatureID: () => y.CATALOG_PATH,
      merge: () => !1
    });
  }
  get pollingInterval() {
    return this._pollingInterval;
  }
  set pollingInterval(e) {
    const n = this._pollingInterval;
    this._pollingInterval = e, this.eDeliver() && this.eNotify({
      getNotifier: () => this,
      getEventType: () => 1,
      // SET
      getFeature: () => this.eClass().getEStructuralFeature(y.POLLING_INTERVAL),
      getOldValue: () => n,
      getNewValue: () => e,
      getPosition: () => -1,
      wasSet: () => !0,
      isTouch: () => !1,
      isReset: () => !1,
      getFeatureID: () => y.POLLING_INTERVAL,
      merge: () => !1
    });
  }
  get readImplementations() {
    return this._readImplementations;
  }
  set readImplementations(e) {
    const n = this._readImplementations;
    this._readImplementations = e, this.eDeliver() && this.eNotify({
      getNotifier: () => this,
      getEventType: () => 1,
      // SET
      getFeature: () => this.eClass().getEStructuralFeature(y.READ_IMPLEMENTATIONS),
      getOldValue: () => n,
      getNewValue: () => e,
      getPosition: () => -1,
      wasSet: () => !0,
      isTouch: () => !1,
      isReset: () => !1,
      getFeatureID: () => y.READ_IMPLEMENTATIONS,
      merge: () => !1
    });
  }
  get callBase() {
    return this._callBase;
  }
  set callBase(e) {
    const n = this._callBase;
    this._callBase = e, this.eDeliver() && this.eNotify({
      getNotifier: () => this,
      getEventType: () => 1,
      // SET
      getFeature: () => this.eClass().getEStructuralFeature(y.CALL_BASE),
      getOldValue: () => n,
      getNewValue: () => e,
      getPosition: () => -1,
      wasSet: () => !0,
      isTouch: () => !1,
      isReset: () => !1,
      getFeatureID: () => y.CALL_BASE,
      merge: () => !1
    });
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(e) {
    switch (this.eClass().getFeatureID(e)) {
      case y.CONNECTION:
        return this.connection;
      case y.CATALOG_PATH:
        return this.catalogPath;
      case y.POLLING_INTERVAL:
        return this.pollingInterval;
      case y.READ_IMPLEMENTATIONS:
        return this.readImplementations;
      case y.CALL_BASE:
        return this.callBase;
      default:
        return super.eGet(e);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(e, n) {
    switch (this.eClass().getFeatureID(e)) {
      case y.CONNECTION:
        this.connection = n, super.eSet(e, n);
        break;
      case y.CATALOG_PATH:
        this.catalogPath = n, super.eSet(e, n);
        break;
      case y.POLLING_INTERVAL:
        this.pollingInterval = n, super.eSet(e, n);
        break;
      case y.READ_IMPLEMENTATIONS:
        this.readImplementations = n, super.eSet(e, n);
        break;
      case y.CALL_BASE:
        this.callBase = n, super.eSet(e, n);
        break;
      default:
        super.eSet(e, n);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(e) {
    switch (this.eClass().getFeatureID(e)) {
      case y.CONNECTION:
        return this._connection !== void 0;
      case y.CATALOG_PATH:
        return this._catalogPath !== "/catalog/";
      case y.POLLING_INTERVAL:
        return this._pollingInterval !== 3e4;
      case y.READ_IMPLEMENTATIONS:
        return this._readImplementations !== "";
      case y.CALL_BASE:
        return this._callBase !== "";
      default:
        return super.eIsSet(e);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(e) {
    switch (this.eClass().getFeatureID(e)) {
      case y.CONNECTION:
        this._connection = void 0;
        return;
      case y.CATALOG_PATH:
        this._catalogPath = "/catalog/";
        return;
      case y.POLLING_INTERVAL:
        this._pollingInterval = 3e4;
        return;
      case y.READ_IMPLEMENTATIONS:
        this._readImplementations = "";
        return;
      case y.CALL_BASE:
        this._callBase = "";
        return;
      default:
        super.eUnset(e);
    }
  }
}
class ue extends Ge {
  // Lazy singleton instance
  static _instance;
  static get eINSTANCE() {
    return this._instance || (this._instance = new ue()), this._instance;
  }
  constructor() {
    super(), this.setEPackage(S.eINSTANCE);
  }
  /**
   * Create a new IDdsrStoreConfiguration instance
   */
  createIDdsrStoreConfiguration() {
    return new y();
  }
  /**
   * Create an instance of the given class
   */
  create(e) {
    switch (e.getName()) {
      case "IDdsrStoreConfiguration":
        return this.createIDdsrStoreConfiguration();
      default:
        throw new Error(`Unknown class: ${e.getName()}`);
    }
  }
}
function rt(t) {
  const e = P.INSTANCE.getEPackage(t);
  if (!e)
    throw new Error(`EPackage '${t}' is not registered. Access the eINSTANCE of that model's generated package (or register it via EPackageRegistry.INSTANCE.registerPackage) before initializing DdsrstorePackage.`);
  return e;
}
class S extends Le {
  static eNAME = "ddsrstore";
  static eNS_URI = "http://daanse-board-ddsr/datasource/ddsr";
  static eNS_PREFIX = "ddsrstore";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    return this._instance || (this._instance = new S(), this._instance.init()), this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    I_DDSR_STORE_CONFIGURATION: null,
    I_DDSR_STORE_CONFIGURATION__CONNECTION: null,
    I_DDSR_STORE_CONFIGURATION__CATALOG_PATH: null,
    I_DDSR_STORE_CONFIGURATION__POLLING_INTERVAL: null,
    I_DDSR_STORE_CONFIGURATION__READ_IMPLEMENTATIONS: null,
    I_DDSR_STORE_CONFIGURATION__CALL_BASE: null
  };
  constructor() {
    super(), this.setName(S.eNAME), this.setNsURI(S.eNS_URI), this.setNsPrefix(S.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    P.INSTANCE.set(S.eNS_URI, this), this.setEFactoryInstance(ue.eINSTANCE);
    const e = new Be();
    e.setName("IDdsrStoreConfiguration"), e.setAbstract(!1), e.setInterface(!1), this.getEClassifiers().push(e), e.setEPackage(this), S.Literals.I_DDSR_STORE_CONFIGURATION = e;
    const n = new U();
    n.setName("connection"), n.setLowerBound(0), n.setUpperBound(1), e.getEStructuralFeatures().push(n), S.Literals.I_DDSR_STORE_CONFIGURATION__CONNECTION = n;
    const a = new U();
    a.setName("catalogPath"), a.setLowerBound(0), a.setUpperBound(1), a.setDefaultValueLiteral("/catalog/"), e.getEStructuralFeatures().push(a), S.Literals.I_DDSR_STORE_CONFIGURATION__CATALOG_PATH = a;
    const o = new U();
    o.setName("pollingInterval"), o.setLowerBound(0), o.setUpperBound(1), o.setDefaultValueLiteral("30000"), e.getEStructuralFeatures().push(o), S.Literals.I_DDSR_STORE_CONFIGURATION__POLLING_INTERVAL = o;
    const r = new U();
    r.setName("readImplementations"), r.setLowerBound(0), r.setUpperBound(1), r.setDefaultValueLiteral(""), e.getEStructuralFeatures().push(r), S.Literals.I_DDSR_STORE_CONFIGURATION__READ_IMPLEMENTATIONS = r;
    const s = new U();
    s.setName("callBase"), s.setLowerBound(0), s.setUpperBound(1), s.setDefaultValueLiteral(""), e.getEStructuralFeatures().push(s), S.Literals.I_DDSR_STORE_CONFIGURATION__CALL_BASE = s, S.Literals.I_DDSR_STORE_CONFIGURATION.getESuperTypes().push(rt("http://org.eclipse.daanse.board.app.lib.datasource.base").getEClassifier("IBaseConnectionConfiguration")), S.Literals.I_DDSR_STORE_CONFIGURATION__CONNECTION.setEType(V().getEClassifier("EString")), S.Literals.I_DDSR_STORE_CONFIGURATION__CATALOG_PATH.setEType(V().getEClassifier("EString")), S.Literals.I_DDSR_STORE_CONFIGURATION__POLLING_INTERVAL.setEType(V().getEClassifier("EInt")), S.Literals.I_DDSR_STORE_CONFIGURATION__READ_IMPLEMENTATIONS.setEType(V().getEClassifier("EString")), S.Literals.I_DDSR_STORE_CONFIGURATION__CALL_BASE.setEType(V().getEClassifier("EString"));
  }
}
function st() {
  S.eINSTANCE;
}
const it = `<?xml version="1.0" encoding="UTF-8"?>
<ecore:EPackage xmi:version="2.0" xmlns:xmi="http://www.omg.org/XMI" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:ecore="http://www.eclipse.org/emf/2002/Ecore" name="services" nsURI="http://eclipse.org/fennec/services/1.0" nsPrefix="services">
  <eAnnotations source="Version">
    <details key="value" value="1.0"/>
  </eAnnotations>
  <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
    <details key="complianceLevel" value="17.0"/>
    <details key="oSGiCompatible" value="true"/>
    <details key="basePackage" value="org.eclipse.fennec"/>
    <details key="resource" value="XMI"/>
    <details key="documentation" value="Gecko DDSR — Dynamic Distributed Service Registry. Language-neutral model of an OSGi-inspired service registry that spans Java, TypeScript, and Python. Combines OSGi DS (declarative components, references, lifecycle) with OSGi service-registry events and a UDDI-style central Broker (Remote Registry). The model is the contract between Java and TypeScript implementations — see REQUIREMENTS.md NFR-Behavioral-Parity."/>
  </eAnnotations>
  <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
    <details key="settingDelegates" value="http://www.eclipse.org/fennec/m2x/ocl/1.0"/>
    <details key="validationDelegates" value="http://www.eclipse.org/fennec/m2x/ocl/1.0"/>
  </eAnnotations>
  <eClassifiers xsi:type="ecore:EEnum" name="ServiceScope">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="OSGi service scope. SINGLETON = one instance shared by all consumers; BUNDLE = one instance per consuming bundle/provider; PROTOTYPE = a new instance per consumer request."/>
    </eAnnotations>
    <eLiterals name="SINGLETON"/>
    <eLiterals name="BUNDLE" value="1"/>
    <eLiterals name="PROTOTYPE" value="2"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ReferenceCardinality">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Cardinality of a ComponentReference. ZERO_OR_ONE = 0..1; ONE = 1..1; ZERO_OR_MANY = 0..*; ONE_OR_MANY = 1..*. Drives whether a missing reference leaves a component UNSATISFIED."/>
    </eAnnotations>
    <eLiterals name="ZERO_OR_ONE"/>
    <eLiterals name="ONE" value="1"/>
    <eLiterals name="ZERO_OR_MANY" value="2"/>
    <eLiterals name="ONE_OR_MANY" value="3"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ReferencePolicy">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Reference rebinding policy. STATIC = component is deactivated and reactivated when a target service changes; DYNAMIC = component stays active and is notified via bind/unbind callbacks."/>
    </eAnnotations>
    <eLiterals name="STATIC"/>
    <eLiterals name="DYNAMIC" value="1"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ReferencePolicyOption">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Reference rebinding eagerness. RELUCTANT = keep current binding even if a higher-ranked target appears; GREEDY = switch to a higher-ranked target."/>
    </eAnnotations>
    <eLiterals name="RELUCTANT"/>
    <eLiterals name="GREEDY" value="1"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ConfigurationPolicy">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Whether a component depends on Configuration Admin. OPTIONAL = activate without configuration if none is present; REQUIRE = activate only when configuration is present; IGNORE = never consult configuration."/>
    </eAnnotations>
    <eLiterals name="OPTIONAL"/>
    <eLiterals name="REQUIRE" value="1"/>
    <eLiterals name="IGNORE" value="2"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ComponentState">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Runtime state of a ComponentConfiguration. Values follow ComponentConfigurationDTO and are bitwise-combinable so the same int can express composite states in transit. UNSATISFIED_CONFIGURATION = required configuration missing; UNSATISFIED_REFERENCE = required service missing; SATISFIED = all dependencies present; ACTIVE = activate() succeeded; FAILED_ACTIVATION = activate() threw — failure detail in ComponentConfiguration.failure."/>
    </eAnnotations>
    <eLiterals name="UNSATISFIED_CONFIGURATION" value="1"/>
    <eLiterals name="UNSATISFIED_REFERENCE" value="2"/>
    <eLiterals name="SATISFIED" value="4"/>
    <eLiterals name="ACTIVE" value="8"/>
    <eLiterals name="FAILED_ACTIVATION" value="16"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ServiceEventType">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Lifecycle event types. Values follow org.osgi.framework.ServiceEvent and are bitwise-combinable so listener filters can subscribe to multiple types at once. UNSPECIFIED = no type set; exists only so that none of the meaningful literals is the EMF default, because EMF omits an attribute whose value equals the default and a required type would then be missing on the wire (see OPEN_ISSUES W4). REGISTERED = service appeared; MODIFIED = properties changed, still matches subscriber filter; UNREGISTERING = service is being removed; MODIFIED_ENDMATCH = properties changed, no longer matches subscriber filter. UPGRADE_AVAILABLE = a newer ServiceImplementation that declares replaces = the referenced one has been published under DEPRECATE_AND_DRAIN; the old service stays live, consumers should re-lookup and migrate at their own pace. RETIRED = the service has been fully removed from the registry after an UNREGISTERING; sessions still holding a lease on it are released. Both extend the OSGi set; see docs/UPDATE_POLICY.md. ServiceEvent.reasonCode tells why an UNREGISTERING / RETIRED happened."/>
    </eAnnotations>
    <eLiterals name="UNSPECIFIED"/>
    <eLiterals name="REGISTERED" value="1"/>
    <eLiterals name="MODIFIED" value="2"/>
    <eLiterals name="UNREGISTERING" value="4"/>
    <eLiterals name="MODIFIED_ENDMATCH" value="8"/>
    <eLiterals name="UPGRADE_AVAILABLE" value="16"/>
    <eLiterals name="RETIRED" value="32"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="FieldOption">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Field-injection strategy for a dynamic ComponentReference. REPLACE = the entire collection field is replaced on each update; UPDATE = the collection is mutated in place."/>
    </eAnnotations>
    <eLiterals name="REPLACE"/>
    <eLiterals name="UPDATE" value="1"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="CollectionType">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Element type expected by a reference field/collection. SERVICE = injected service objects; REFERENCE = ServiceReferences; SERVICEOBJECTS = ComponentServiceObjects-like accessors; PROPERTIES = property maps; TUPLE = (props, service) tuples."/>
    </eAnnotations>
    <eLiterals name="SERVICE"/>
    <eLiterals name="REFERENCE" value="1"/>
    <eLiterals name="SERVICEOBJECTS" value="2"/>
    <eLiterals name="PROPERTIES" value="3"/>
    <eLiterals name="TUPLE" value="4"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="LifecycleHookKind">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Kind of lifecycle callback a component declares. Language-neutral renaming of OSGi DS activate/deactivate/modified/activation-fields/init."/>
    </eAnnotations>
    <eLiterals name="ACTIVATE"/>
    <eLiterals name="DEACTIVATE" value="1"/>
    <eLiterals name="MODIFIED" value="2"/>
    <eLiterals name="ACTIVATION_FIELD" value="3"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ReferenceBindingKind">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Kind of binding callback for a ComponentReference. BIND = called when a target is bound; UNBIND = called when a target is unbound; UPDATED = called when target properties change; FIELD = the reference targets a field, not a method."/>
    </eAnnotations>
    <eLiterals name="BIND"/>
    <eLiterals name="UNBIND" value="1"/>
    <eLiterals name="UPDATED" value="2"/>
    <eLiterals name="FIELD" value="3"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="DiagnosticSeverity">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Severity of a Diagnostic. Values are bitwise-combinable so aggregate diagnostics carry the maximum severity of their children. The numeric values follow the established Diagnostic-severity convention used in the EMF runtime (OK=0, INFO=1, WARNING=2, ERROR=4, CANCEL=8) so existing tooling on the Java side can map without ceremony."/>
    </eAnnotations>
    <eLiterals name="OK"/>
    <eLiterals name="INFO" value="1"/>
    <eLiterals name="WARNING" value="2"/>
    <eLiterals name="ERROR" value="4"/>
    <eLiterals name="CANCEL" value="8"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="FlavorKind">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Identifier of a transport flavor. Reference values REST, MQTT and AMQP ship with the project. New flavors are added by extending ServiceFlavor and adding a literal here. Consumers attach FlavorKind values to their ConsumerCapability so the registry can filter implementations by transport compatibility."/>
    </eAnnotations>
    <eLiterals name="REST"/>
    <eLiterals name="MQTT" value="1"/>
    <eLiterals name="AMQP" value="2"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="HttpMethod">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="HTTP request method used by a RestOperationFlavor."/>
    </eAnnotations>
    <eLiterals name="GET"/>
    <eLiterals name="POST" value="1"/>
    <eLiterals name="PUT" value="2"/>
    <eLiterals name="PATCH" value="3"/>
    <eLiterals name="DELETE" value="4"/>
    <eLiterals name="HEAD" value="5"/>
    <eLiterals name="OPTIONS" value="6"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ParameterBinding">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Where a Parameter of a ServiceOperation travels on a REST wire (RestParameterBinding). BODY = part of the request payload; this is the default, so a parameter without an explicit binding is BODY and the literal is omitted from the wire by EMF, which is intended here. QUERY = query parameter, key = wireName or the parameter name. HEADER = HTTP header, name = wireName or the parameter name. PATH = substituted into a '{name}' template segment of RestOperationFlavor.path. Transport-specific by design: it lives in the flavor layer (im1), not on the catalog Parameter (sd1), so a binding change never moves a contract address."/>
    </eAnnotations>
    <eLiterals name="BODY"/>
    <eLiterals name="QUERY" value="1"/>
    <eLiterals name="HEADER" value="2"/>
    <eLiterals name="PATH" value="3"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="Delivery">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="How the value of a slot arrives (Parameter.delivery). VALUE = at once and complete; the default, so a slot that says nothing is a value and the literal is not serialized. PROMISE = one value that arrives later, as an event: the operation may take its time, and a caller should not wait for it on a thread or with a short timeout. Only a return value can be a promise. It says WHEN the value comes and nothing about what it is, so it is not part of the sd1 fingerprint — the same contract may be read synchronously. STREAM = any number of values, one after the other, over time: their number is not known in advance, the stream ends or fails, and either end may stop it. A return value that is a stream flows from the provider to the caller, an argument that is one flows from the caller to the provider, and an operation may have both. STREAM changes what is exchanged and is part of the sd1 fingerprint. What the kinds are called in a language is the language's: Java PushStream or Flow.Publisher for a stream and Promise or CompletionStage for a promise, TypeScript AsyncIterable and Promise, Python AsyncIterator and Awaitable. BROADCAST = a stream that one source sends to every receiver at once, at its own pace (#252): it is subscribed to, not called, so it has no arguments and no session, and only a return value can be one. The source never learns how fast a receiver is — there is no backpressure — and each receiver protects itself with a buffer whose overflow the contract states (Parameter.overflow). BROADCAST is part of the sd1 fingerprint, together with the overflow policy."/>
    </eAnnotations>
    <eLiterals name="VALUE"/>
    <eLiterals name="PROMISE" value="1"/>
    <eLiterals name="STREAM" value="2"/>
    <eLiterals name="BROADCAST" value="3"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="OverflowPolicy">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="What a receiver of a BROADCAST does when its buffer is full (Parameter.overflow). The values follow the per-subscription buffer of Gecko Messaging. FAIL = the receiver must not lose a value: its subscription ends with an error and it starts over, e.g. from a snapshot; the default, so a contract that says nothing promises no loss. DISCARD_OLDEST = latest wins: the oldest buffered value is dropped for the new one, for readings where only the current value counts. BLOCK = the receiver holds up its own delivery until there is room; nothing is lost, but a messaging broker may drop or disconnect a receiver that stays slow. A receiver may make the policy stricter (replace DISCARD_OLDEST with FAIL or BLOCK), never looser."/>
    </eAnnotations>
    <eLiterals name="FAIL"/>
    <eLiterals name="DISCARD_OLDEST" value="1"/>
    <eLiterals name="BLOCK" value="2"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="MessagingQos">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Quality-of-service level of a message. AT_MOST_ONCE (0, fire-and-forget); AT_LEAST_ONCE (1, acknowledged, redelivered — the default); EXACTLY_ONCE (2, where the protocol has it: MQTT does, AMQP 0-9-1 does not and refuses it)."/>
    </eAnnotations>
    <eLiterals name="AT_MOST_ONCE"/>
    <eLiterals name="AT_LEAST_ONCE" value="1"/>
    <eLiterals name="EXACTLY_ONCE" value="2"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="RegistryKind">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Discriminator on ServiceRegistry. LOCAL = in-process registry (LocalServiceRegistry); REMOTE = central broker (RemoteServiceRegistry). Duplicates the subclass relation but is handy for filtering heterogeneous registry lists."/>
    </eAnnotations>
    <eLiterals name="LOCAL"/>
    <eLiterals name="REMOTE" value="1"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ExpressionLanguage">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Identifier of the expression language used in an ExpressionConstraint or Invariant. Only OCL ships with the prototype; the discriminator is here so the model can later carry CEL / JSON-Logic / a homegrown sublanguage without a structural migration. Cross-language portability of expressions is a separate concern — see REQUIREMENTS NFR-Behavioral-Parity."/>
    </eAnnotations>
    <eLiterals name="OCL"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="CatalogStatus">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Lifecycle marker on a ServiceInterface in the API catalog. ACTIVE = freely publishable and lookupable. DEPRECATED = still usable (existing implementations stay live, lookups still resolve), but new publishImplementation calls return a WARNING diagnostic and the catalog UI flags the entry for migration. There is no further status — removeCatalogEntry rejects while implementations exist."/>
    </eAnnotations>
    <eLiterals name="ACTIVE"/>
    <eLiterals name="DEPRECATED" value="1"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="UpdatePolicy">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="How the broker treats a ServiceImplementation once a successor for it is published (docs/UPDATE_POLICY.md). UNSPECIFIED = not set: on a ServiceInterface the broker default applies (DEPRECATE_AND_DRAIN), on a ServiceImplementation the policy of its ServiceInterface applies — it is the EMF default literal so that any explicit choice always reaches the wire (same reasoning as ServiceEventType.UNSPECIFIED, OPEN_ISSUES W4). EVERGREEN = old and new stay registered side by side indefinitely; retirement is a manual withdraw (broker API itself, infrastructure services). DEPRECATE_AND_DRAIN = the successor is published, the old one is flagged and lookups prefer the successor, consumers get UPGRADE_AVAILABLE, the old one is retired once the last ConsumerSession lease on it has been released or expired. HARD_CUTOVER = the successor is published, after cutoverGraceMillis the broker sends UNREGISTERING for the old one regardless of open leases (security fix, breaking change)."/>
    </eAnnotations>
    <eLiterals name="UNSPECIFIED"/>
    <eLiterals name="EVERGREEN" value="1"/>
    <eLiterals name="DEPRECATE_AND_DRAIN" value="2"/>
    <eLiterals name="HARD_CUTOVER" value="3"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ConnectionState">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="State of a LocalServiceRegistry's link to its Remote Registry. CONNECTED = snapshot received and event stream alive; DEGRADED = link lost, reconnect in progress, cached state still served to read-only consumers; OFFLINE = never connected, or reconnect has permanently failed. While DEGRADED or OFFLINE, write operations (publish / withdraw / catalog mutations) MUST be rejected with a Diagnostic; reads continue against the last known snapshot."/>
    </eAnnotations>
    <eLiterals name="CONNECTED"/>
    <eLiterals name="DEGRADED" value="1"/>
    <eLiterals name="OFFLINE" value="2"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="SecuritySchemeKind">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Discriminator of SecurityScheme, as FlavorKind is for ServiceFlavor. Projected as the 'kind' attribute of the implied 'services.security' capability, so a consumer can require a way of proving itself at lookup time."/>
    </eAnnotations>
    <eLiterals name="BEARER_TOKEN"/>
    <eLiterals name="MUTUAL_TLS" value="1"/>
    <eLiterals name="CONNECTION" value="2"/>
    <eLiterals name="API_KEY" value="3"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ApiKeyLocation">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Where an API key travels on an HTTP call, as OpenAPI's 'in' of an apiKey scheme says."/>
    </eAnnotations>
    <eLiterals name="HEADER"/>
    <eLiterals name="QUERY" value="1"/>
    <eLiterals name="COOKIE" value="2"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="NamedElement" abstract="true" interface="true">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Mixin interface for anything carrying an identifying name. Names identify within their containment scope, not globally — multiple objects with the same name in the same XMI document are legal (e.g. a ServiceOperation 'listCatalog' on the interface and a RestOperationFlavor 'listCatalog' on a binding). Cross-references resolve via positional URI fragments, not by name."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="name" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Identifying name within the containment scope. Convention: symbolic, language-neutral (e.g. 'PaymentService', 'com.example.payment.PaymentService'), not a display label. Not an XMI iD — see the class docstring."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="VersionedElement" abstract="true" interface="true">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="validSemver"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Mixin for elements that carry a semver version (ServiceInterface, ServiceProvider, ServiceImplementation, ServiceException). Together with NamedElement, (name, version) forms a stable identity across catalog releases."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="validSemver" value="version = null or version.matches('^\\\\d+\\\\.\\\\d+\\\\.\\\\d+(-[0-9A-Za-z.-]+)?$')"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="version" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Semver string, e.g. '1.4.2' or '2.0.0-rc1'. Validated against the major.minor.micro[-qualifier] grammar via the validSemver invariant. Code Publisher derives artifact semver from this field (see REQUIREMENTS FR-CodeDist-Versioning)."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="Property" abstract="true" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Abstract base for typed service properties. Replaces OSGi's Map&lt;String, Object> properties with a containment hierarchy that survives wire serialization across languages. Each concrete subclass adds a typed 'value' attribute."/>
    </eAnnotations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="StringProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying a single string value."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="IntProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying a 32-bit integer value."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="LongProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying a 64-bit integer value."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//ELong"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="DoubleProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying a 64-bit IEEE-754 floating-point value."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDouble"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="FloatProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying a 32-bit IEEE-754 floating-point value."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EFloat"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ShortProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying a 16-bit integer value."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EShort"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="BoolProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying a boolean value."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="StringListProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying an ordered list of strings. Used where OSGi would use String[] (e.g. configuration PIDs, accepted content types). Empty list = no values; null = no value at all."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" unique="false"
        upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="EObjectProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying a model as its value, for an argument or a result that is itself an EObject rather than a scalar. Containment, because the value travels with the message: a reference would point at something the receiver does not have."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="value" eType="ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EObject"
        containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The model this property carries. What it is allowed to be is stated by the slot it fills - the Parameter's eType."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="EObjectListProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying an ordered list of models, for an argument or a result whose slot is model-typed and many-valued (upperBound other than 1). The twin of StringListProperty for models; containment for the reason EObjectProperty gives. Empty list = no values; a list keeps its order and may not hold the same object twice."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="value" upperBound="-1"
        eType="ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EObject" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The models this property carries, in order. What each is allowed to be is stated by the slot it fills - the Parameter's eType."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ValueListProperty" eSuperTypes="#//Property">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="typeOrEType nullsWithinValues"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Property carrying an ordered list of values of one data type, for an argument or a result whose slot is typed by a data type and many-valued (upperBound other than 1). The twin of EObjectListProperty for values: the type travels with the values, so a receiver without a contract reads numbers as numbers. Each value is the literal of its data type (EcoreUtil.convertToString / createFromString); the list keeps its order and may hold the same value twice. Empty list = no values."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="typeOrEType" value="type &lt;> null or eType &lt;> null"/>
      <details key="nullsWithinValues" value="nullAt->forAll(i | i >= 0 and i &lt; value->size())"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="type" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Language-neutral type name of every value, as Parameter.type writes it ('long', 'int', 'double', 'boolean', 'string', …). A writer sets it whenever the type is one of these; 'eType' is the precise statement for any other data type. At least one of the two MUST be set."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="eType" eType="ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EDataType">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The data type of every value, for a type the neutral names do not cover (an EDataType or EEnum of a payload model). Serialized as a cross-document href '&lt;nsURI>#//&lt;Name>'; a reader that cannot resolve it falls back to 'type', and without 'type' reads the literals as text."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="value" unique="false"
        upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="One literal per position, in order. At a position named in 'nullAt' the entry is a placeholder (written as the empty string) and is not read."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="nullAt" upperBound="-1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Zero-based positions in 'value' that hold null. Explicit rather than a nil element, so every codec (XMI, Protobuf, JSON, the TS track) carries it the same way. Empty = no null."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceOperation" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="onlyAReturnValueIsPromised onlyAReturnValueIsBroadcast broadcastTakesNoArguments"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="onlyAReturnValueIsPromised" value="parameters->forAll(p | p.delivery &lt;> Delivery::PROMISE)"/>
      <details key="onlyAReturnValueIsBroadcast" value="parameters->forAll(p | p.delivery &lt;> Delivery::BROADCAST)"/>
      <details key="broadcastTakesNoArguments" value="returnValue = null or returnValue.delivery &lt;> Delivery::BROADCAST or parameters->isEmpty()"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="A single language-neutral operation on a ServiceInterface: parameters in order, optional return type with constraints, declared exceptions. The Code Publisher uses ServiceOperations to emit typed method signatures in Java/TS/Python stub artifacts."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="description" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Human-readable description; rendered as JavaDoc / TSDoc / Python docstring on the generated stub."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="parameters" upperBound="-1"
        eType="#//Parameter" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Ordered list of input parameters. Order is the visible order in the generated stub signature and is determined by Parameter.index."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="returnValue" eType="#//Parameter"
        containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The operation's return slot, expressed as a Parameter: type, multiplicity and constraints in one place. Unset = void/None/no return value. 'index' is meaningless here and stays 0, 'optional' says the result may be null, 'defaultValue' has no meaning. Replaces the former 'returnType' string and 'returnConstraints' — a Parameter carries its own constraints."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="exceptions" upperBound="-1"
        eType="#//ServiceException">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ServiceExceptions this operation may raise. Non-containment: the actual ServiceException objects are owned by the enclosing ServiceInterface."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="preconditions" upperBound="-1"
        eType="#//Invariant" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Conditions that MUST hold when the operation is called. Evaluation context: 'self' = receiver, 'params' = map of incoming parameter values by name, 'op' = this ServiceOperation. Caller-side violations cause the framework to reject the call without invoking the implementation."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="postconditions" upperBound="-1"
        eType="#//Invariant" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Conditions that MUST hold after the operation returns successfully. Evaluation context: as preconditions, plus 'result' = the return value (null if the operation has no return). Violations are framework bugs / implementation-contract breaches and are surfaced as ERROR diagnostics."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="security"
        eType="#//SecurityRequirement" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="What a caller must present before THIS operation runs. Overrides ServiceInterface.security for the one operation; null = the interface-level requirement applies. Read by whoever serves the operation — the generic REST/MQTT dispatcher takes it from the document, a hand-written resource is expected to honour it — and by the caller's SDK, which knows from it that a credential has to travel."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="properties" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Constant metadata of this operation that Fennec Services does not interpret and never enforces, e.g. matter.privilege=OPERATE for a gateway that derives its permission list from the contract. A Property carries a name AND a value, and sd1 hashes that value — another value is another contract. Whoever gives a key a meaning (the service itself, a gateway) also enforces it; what a caller must present to Fennec Services is 'security', not this. Empty = the operation carries no metadata."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="Parameter" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="typeOrEType boundsOrdered requiredSlotHasLowerBound streamIsUnbounded overflowOnlyOnBroadcast"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="A typed, named, positional input to a ServiceOperation — and, as ServiceOperation.returnValue, its return slot. Constraints attach as containments. The parameter name appears as the argument name in generated stubs (subject to language-specific keyword escaping)."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="typeOrEType" value="type &lt;> null or eType &lt;> null"/>
      <details key="boundsOrdered" value="upperBound = -1 or upperBound >= lowerBound"/>
      <details key="requiredSlotHasLowerBound" value="optional or lowerBound >= 1"/>
      <details key="streamIsUnbounded" value="(delivery &lt;> Delivery::STREAM and delivery &lt;> Delivery::BROADCAST) or upperBound = -1"/>
      <details key="overflowOnlyOnBroadcast" value="delivery = Delivery::BROADCAST or overflow = OverflowPolicy::FAIL"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="index" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Zero-based position in the operation signature. Independent of the name so that renaming a parameter does not reorder others."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="type" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Language-neutral type name. Code Publisher maps to the idiomatic language type (e.g. 'string' → Java String / TS string / Python str). Custom types reference other ServiceInterfaces by qualified name. For EMF values 'eType' is the precise statement: where it is set it wins for stub generation and 'type' may be omitted. At least one of the two MUST be set."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="eType" eType="ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClassifier">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Metamodel type of this value: an EClass for EObject values, an Ecore EDataType for primitives (EString, EInt, EDouble, …). Serialized as a cross-document href '&lt;nsURI>#//&lt;Name>' and NOT required to be resolvable by the reader — broker, fingerprint and stub generators read the proxy URI, so a catalog document parses and hashes without the provider's domain metamodel on the classpath."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="lowerBound" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt"
        defaultValueLiteral="1">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Minimum number of values, inclusive, with the same meaning as ETypedElement.lowerBound: 1 = one value required, 0 = may be absent. Precedence: for a SINGLE-valued slot (upperBound = 1) 'optional' is authoritative and this value is ignored — by the sd1 canonical form as well, which is why a contract written before the bounds existed keeps its fingerprint. It earns its keep on multi-valued slots ('at least two elements'). Only the genuine contradiction is rejected: a slot that is not optional cannot have a lower bound of 0."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="upperBound" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt"
        defaultValueLiteral="1">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Maximum number of values, inclusive. 1 = single value (the default), -1 = unbounded. Whether an unbounded slot is a collection that arrives complete or a stream over time is said by 'delivery'. As soon as it deviates from 1 the slot is multi-valued, and the sd1 canonical form renders both bounds."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="optional" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean" defaultValueLiteral="false">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="If true, the caller may omit this parameter. Generated stubs render optional parameters with their language-idiomatic mechanism (Java overloads/Optional, TS '?:', Python default values)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="defaultValue" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="String-encoded default value (parsed per type by the implementation). Only meaningful when optional = true."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="description" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Doc text; rendered as @param JavaDoc / TSDoc tag / Python docstring entry."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="delivery" lowerBound="1" eType="#//Delivery"
        defaultValueLiteral="VALUE">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="How the value of this slot arrives: VALUE (the default) at once, PROMISE later as one event, STREAM as any number of values over time. On ServiceOperation.returnValue it describes what comes back; on a parameter it describes what the caller hands over, where only VALUE and STREAM make sense. A STREAM slot is unbounded (upperBound = -1): how many values there will be is exactly what a stream does not say in advance. It differs from a multi-valued VALUE slot — a list — in that a list arrives complete. BROADCAST, only on a return value of an operation without arguments, is a stream shared by every receiver; it is unbounded as well."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="overflow" lowerBound="1"
        eType="#//OverflowPolicy" defaultValueLiteral="FAIL">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="What a receiver of a BROADCAST may lose when it falls behind: FAIL (the default) nothing, it fails and starts over; DISCARD_OLDEST the oldest buffered values, latest wins; BLOCK nothing, it holds up its own delivery. Only meaningful on a BROADCAST slot and left at the default everywhere else (constraint overflowOnlyOnBroadcast). It is the receiver's default for its buffer, which a receiver may only make stricter, and it is part of the sd1 fingerprint of a BROADCAST slot."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="constraints" upperBound="-1"
        eType="#//ParameterConstraint" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Validity constraints. Multiple constraints AND together — a value must satisfy all of them."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ParameterConstraint" abstract="true">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Abstract base for validity constraints on Parameter values or ServiceOperation return values. Constraints are positional under their parameter (not separately named), so they do NOT mix in NamedElement."/>
    </eAnnotations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="RequiredConstraint" eSuperTypes="#//ParameterConstraint">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Marker constraint: parameter MUST NOT be null/None/undefined. Redundant with Parameter.optional = false (and with lowerBound = 1) but explicit — a publisher that states nullability through constraints rather than through the flag says the same thing."/>
    </eAnnotations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="NumericRangeConstraint" eSuperTypes="#//ParameterConstraint">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="atLeastOneBound rangeOrdered"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Numeric range. EDouble is used for all numeric types — the implementation casts back into the parameter's actual numeric type for comparison. Unset min = no lower bound; unset max = no upper bound. At least one of min/max should be set (OCL invariant TODO)."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="atLeastOneBound" value="min &lt;> null or max &lt;> null"/>
      <details key="rangeOrdered" value="min = null or max = null or min &lt;= max"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="min" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDoubleObject">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Lower bound. Unset = -∞ — an object type on purpose: this class compares its bounds against null in its own constraints, and a primitive EDouble could never be null. A generator has to be able to tell &quot;no bound&quot; from &quot;the bound zero&quot;."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="max" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDoubleObject">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Upper bound. Unset = +∞."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="inclusiveMin" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean" defaultValueLiteral="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="true = value >= min allowed (default); false = strict greater-than."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="inclusiveMax" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean" defaultValueLiteral="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="true = value &lt;= max allowed (default); false = strict less-than."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="StringPatternConstraint" eSuperTypes="#//ParameterConstraint">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="lengthBoundsNonNegative lengthBoundsOrdered"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="String-valued parameter constraint. Pattern uses ECMA-262 regex syntax (natively supported in TS, accepted by Java java.util.regex and Python re with the same minimal subset). Length bounds apply to the unicode code-point length."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="lengthBoundsNonNegative" value="(minLength = null or minLength >= 0) and (maxLength = null or maxLength >= 0)"/>
      <details key="lengthBoundsOrdered" value="minLength = null or maxLength = null or minLength &lt;= maxLength"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="pattern" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ECMA-262 regex. Anchors (^, $) are NOT implicit — to match the entire string, write them explicitly."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="minLength" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Minimum string length, inclusive. Unset = 0."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="maxLength" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Maximum string length, inclusive. Unset = unbounded."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="EnumerationConstraint" eSuperTypes="#//ParameterConstraint">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Closed list of permitted stringified values. The implementation compares the parameter's stringified form against allowedValues with case-sensitive equality."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="allowedValues" lowerBound="1"
        upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Allowed stringified values. At least one entry required."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ExpressionConstraint" eSuperTypes="#//ParameterConstraint #//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Open-ended constraint expressed as an expression in a given language (OCL in the prototype). Use when the typed constraints (Required, NumericRange, StringPattern, Enumeration, CollectionSize) do not fit — e.g. cross-parameter checks ('amount &lt;= account.balance'), conditional rules ('if currency = EUR then amount &lt;= 1000'), or domain logic. Has identity (NamedElement) so engines can report violations by name. Evaluation context: 'self' is the runtime value of the parameter/return value; 'op' is the enclosing ServiceOperation; 'params' is a map from parameter name to runtime value (only available where multiple parameters are in scope — i.e. preconditions/postconditions)."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="language" lowerBound="1"
        eType="#//ExpressionLanguage" defaultValueLiteral="OCL">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Expression language. Only OCL ships with the prototype, but the discriminator is in place so the model can later carry alternative languages without structural migration."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="expression" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The expression text. For OCL: a boolean expression returning true if the constraint is satisfied. Multi-line allowed."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="message" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Optional human-readable explanation shown when the constraint is violated. May reference parameter values via implementation-defined placeholders (e.g. '{amount}' — exact placeholder syntax is an implementation concern)."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="Invariant" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Operation-level pre/postcondition or interface-level always-true expression. Same expression shape as ExpressionConstraint but NOT a ParameterConstraint — invariants are not attached to a single parameter or return value, they describe a contract on the enclosing operation or interface. Evaluation context depends on host: in Operation.preconditions / postconditions, 'self' is the receiver service object and 'params'/'result' are the call's parameters/return value; in ServiceInterface.invariants, 'self' is any instance of the interface."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="language" lowerBound="1"
        eType="#//ExpressionLanguage" defaultValueLiteral="OCL">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Expression language. See ExpressionConstraint.language."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="expression" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The expression text. Boolean. Multi-line allowed."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="message" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Optional human-readable explanation shown when the invariant is violated."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="CollectionSizeConstraint" eSuperTypes="#//ParameterConstraint">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="sizeBoundsNonNegative sizeBoundsOrdered"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Bounds on collection-typed parameters (lists, arrays, sets). Implementation rejects values whose count is outside [minSize, maxSize]. Distinct from Parameter.lowerBound/upperBound: those declare the multiplicity of the slot and are part of the contract signature (they reach the sd1 fingerprint and the generated stub), this constraint is a runtime validity check inside a declared multiplicity."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="sizeBoundsNonNegative" value="(minSize = null or minSize >= 0) and (maxSize = null or maxSize >= 0)"/>
      <details key="sizeBoundsOrdered" value="minSize = null or maxSize = null or minSize &lt;= maxSize"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="minSize" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Minimum element count, inclusive. Unset = 0."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="maxSize" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Maximum element count, inclusive. Unset = unbounded."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceException" eSuperTypes="#//NamedElement #//VersionedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="A declared error a ServiceOperation can raise. Defined once per ServiceInterface and referenced by the operations that may raise it. Carries typed properties for the exception payload, so consumers can extract structured data instead of parsing a message."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="description" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Doc text; rendered as @throws JavaDoc / TSDoc tag / Python docstring entry."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="type" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Symbolic exception type (FQN-style), e.g. 'com.example.payment.InsufficientFundsException'. Distinct from name: 'name' is the catalog identifier, 'type' is what consumers/providers see on the wire."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="properties" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Constant metadata of this error, e.g. code=202 or retryable=false. A Property carries a name AND a value, and sd1 hashes that value — so what stands here is part of the contract and the same for every occurrence of the error, not per-instance data. Per-instance payload is deliberately not modelled: a value that differs per occurrence could never be part of a contract fingerprint. Empty = the error carries nothing but its identity."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceInterface" eSuperTypes="#//NamedElement #//VersionedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="replacedByIsDeprecated modelsUnique"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="The core catalog citizen: a versioned, identified service contract carrying operations and exceptions. Lives containment in RemoteServiceRegistry.catalog. Providers reference it (non-containment) from their ServiceImplementations; consumers look up services by its name."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="immutableAfterPublish" value="-- ServiceInterface is conceptually immutable once added to the catalog (semver: changes mean a new entry, old one optionally deprecated). Enforced at addCatalogEntry / mutation operations, not as a static invariant — placeholder."/>
      <details key="replacedByIsDeprecated" value="replacedBy = null or status.toString() = 'DEPRECATED'"/>
      <details key="modelsUnique" value="models->isUnique(m | m.nsURI)"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="description" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Doc text; rendered as the type-level doc on the generated stub."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="operations" upperBound="-1"
        eType="#//ServiceOperation" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Operations the interface exposes. Empty = marker interface (rare; useful for tagging)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="exceptions" upperBound="-1"
        eType="#//ServiceException" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ServiceExceptions declared at interface level. Individual ServiceOperations reference (non-containment) the ones they may throw."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="invariants" upperBound="-1"
        eType="#//Invariant" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Conditions that MUST hold for every instance of this interface, before and after every operation. Evaluation context: 'self' = the receiver service object. Used for whole-interface contracts (e.g. 'self.balance >= 0 implies self.status = ACTIVE')."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="status" lowerBound="1"
        eType="#//CatalogStatus" defaultValueLiteral="ACTIVE">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Catalog lifecycle status. Set to DEPRECATED by RemoteServiceRegistry.deprecateCatalogEntry; cannot transition back to ACTIVE (deprecation is one-way — a re-introduction is a new ServiceInterface with a new name/version)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="deprecationReason" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Free-form explanation set when status transitions to DEPRECATED. Surfaced in the WARNING Diagnostic that publishImplementation returns against a deprecated interface and in catalog browsers."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="addedBy" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Which system put this contract into the catalog, as the client origin token 'label/runtimeId' (issue #125). Written by the broker from the X-DDSR-Origin header, never by the client body; a call that carried no origin records 'anonymous'. Catalog governance state like status/deprecationReason/replacedBy: NOT part of the sd1 fingerprint, so recording it does not move the catalog address of any contract."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="deprecatedBy" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Which system deprecated this contract, as the client origin token 'label/runtimeId' (issue #125). Set on the transition to DEPRECATED, alongside deprecationReason. There is deliberately no removedBy: a removed entry is gone, and an audit field on a deleted object has nowhere to live — a removal is only visible in the broker log. Not part of the sd1 fingerprint."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="replacedBy" eType="#//ServiceInterface">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Optional migration hint: another ServiceInterface that supersedes this one. Non-containment. Lets tooling chain deprecated → successor → successor for multi-step migration trails."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="updatePolicy" lowerBound="1"
        eType="#//UpdatePolicy">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Default update policy for every ServiceImplementation of this interface; an implementation may override it via ServiceImplementation.updatePolicy. UNSPECIFIED = broker default (DEPRECATE_AND_DRAIN). Lifecycle metadata like status/deprecationReason/replacedBy: not part of the sd1 fingerprint and to be neutralized by contract addressing, so changing the policy does not move the catalog address."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="security"
        eType="#//SecurityRequirement" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Default requirement for every operation of this contract; an operation may override it via ServiceOperation.security. Part of the contract, not of a deployment: it states WHAT a caller must be, transport-neutral. HOW that is proven is the flavor's business (ServiceFlavor.securitySchemes). Absent here and on every operation = the contract states no requirement; whether such a contract may then be called anonymously is a decision of the serving node's configuration, never an implicit 'open'. The broker's own contracts carry these too (#88): the broker's access matrix — publish, consume, curate — is expressed and enforced with the same mechanism as on every peer."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="models" upperBound="-1"
        eType="#//ModelReference" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The payload models this contract's slots are typed with (Parameter.eType), each pinned to the version it means by its fingerprint. Part of the contract: a payload model that changes under the same nsURI is a different exchange, and with the fingerprint here the sd1 moves with it. A broker with a model source checks that every eType's package is listed and resolves at its fingerprint; a consumer fetches what it does not have. Empty = the contract pins no model (eType references still travel as hrefs)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="tags" upperBound="-1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Tag paths the contract asks for, e.g. 'payment/terms/instant' (#272). Only a request: the tag service assigns a tag that exists and is self-assignable, and files every other one for an administrator to accept or discard. Not part of the sd1 fingerprint — tagging something does not change what it is."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ModelReference">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="One payload model a contract uses: its namespace URI and the fingerprint of the version meant. The fingerprint is the one fennec EMF generates for a package (fp1:..., EPackageConfigurator.FINGERPRINT, @EPackage(fingerprint)) and the one the Model Atlas reports, so a reference resolves the same everywhere."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="nsURI" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Namespace URI of the EPackage, as in the eType hrefs of the contract's slots."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="fingerprint" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Fingerprint of the package version meant (fp1:...). Absent = any version under the nsURI; a broker with a model source may then pin the one it resolves."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="LifecycleHook" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Language-neutral handle on a lifecycle callback. Replaces OSGi DS activate/deactivate/modified/activationFields/init annotations. The framework invokes the implementation method whose name matches 'name' at the appropriate lifecycle point."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="kind" lowerBound="1" eType="#//LifecycleHookKind">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Which lifecycle event triggers this hook."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="parameter" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Zero-based constructor parameter index, only meaningful when kind is part of constructor injection (init in DS 1.4)."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ReferenceBinding" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Language-neutral handle on a reference callback or field-injection point. Replaces OSGi DS bind/unbind/updated/field annotations. The framework invokes the implementation method (or sets the field) whose name matches 'name' when the corresponding ComponentReference changes."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="kind" lowerBound="1" eType="#//ReferenceBindingKind">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Which reference event triggers this binding."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="fieldOption" eType="#//FieldOption">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Only meaningful when kind = FIELD: how a collection field is mutated when the reference set changes."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ComponentReference" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="A declared dependency of a component on another service. Models org.osgi.service.component.runtime.dto.ReferenceDTO. Drives whether a ComponentConfiguration becomes SATISFIED."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="interfaceName" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Name of the required ServiceInterface (matches ServiceInterface.name)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="cardinality" lowerBound="1"
        eType="#//ReferenceCardinality" defaultValueLiteral="ONE">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="How many targets are needed/allowed."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="policy" lowerBound="1"
        eType="#//ReferencePolicy" defaultValueLiteral="STATIC">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Rebinding strategy when targets change."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="policyOption" lowerBound="1"
        eType="#//ReferencePolicyOption" defaultValueLiteral="RELUCTANT">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Whether to switch to a higher-ranked target when one appears."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="target" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="LDAP filter narrowing the set of acceptable targets, e.g. '(currency=EUR)'. Empty/unset = any target of the named interface."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="scope" lowerBound="1" eType="#//ServiceScope"
        defaultValueLiteral="BUNDLE">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Scope at which the target is obtained from a ServiceFactory/PrototypeServiceFactory."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="collectionType" eType="#//CollectionType">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Only meaningful for multi-cardinality references with field-injection: element type expected by the collection field."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="parameter" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="DS 1.4: zero-based constructor parameter index when the reference is injected via the constructor."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="bindings" upperBound="-1"
        eType="#//ReferenceBinding" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Callback / field hooks for this reference. Empty = the component is happy to be activated without explicit binding callbacks."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ComponentDescription" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Declarative blueprint of a component, before it has been instantiated as a ComponentConfiguration. Models org.osgi.service.component.runtime.dto.ComponentDescriptionDTO. Owns the references the component needs and the services it can publish."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="factory" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Factory name if this is a DS factory component; null otherwise."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="scope" lowerBound="1" eType="#//ServiceScope"
        defaultValueLiteral="SINGLETON">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Service scope at which instances of this component are handed to consumers."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="implementationId" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Language-neutral symbolic id of the implementation class/module/file. Replaces OSGi 'implementationClass: String' to avoid Java FQN assumptions."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="defaultEnabled" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean" defaultValueLiteral="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Whether the component is enabled at bundle start. Disable via the (future) ServiceComponentRuntime.disableComponent."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="immediate" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean" defaultValueLiteral="false">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="If true, activate as soon as satisfied; if false, only activate when a consumer first requests the service."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="configurationPolicy" lowerBound="1"
        eType="#//ConfigurationPolicy" defaultValueLiteral="OPTIONAL">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Behavior when Configuration Admin has no matching configuration."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="configurationPid" upperBound="-1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="PIDs this component consumes from Configuration Admin. Empty = component name is the default PID."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="serviceInterfaces" upperBound="-1"
        eType="#//ServiceInterface">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ServiceInterfaces this component publishes. Non-containment: shared with the catalog and other ComponentDescriptions / ServiceImplementations."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="properties" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Declared component/service properties (service.ranking, custom properties, target attributes for references)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="factoryProperties" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Factory-specific properties (DS 1.4). Only meaningful if factory != null."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="references" upperBound="-1"
        eType="#//ComponentReference" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Other services this component needs."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="lifecycleHooks" upperBound="-1"
        eType="#//LifecycleHook" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Activate/deactivate/modified callbacks plus DS 1.4 activation fields. Replaces the flat OSGi DS attributes (activate, deactivate, modified, activationFields, init)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="provider" eType="#//ServiceProvider">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The provider that owns this description. Non-containment: the containing relation runs the other way via ServiceProvider.descriptions."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceProvider" eSuperTypes="#//NamedElement #//VersionedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Language-neutral equivalent of an OSGi Bundle: a deployment unit that owns component descriptions and registers services. Identifies who has registered what in the registry; used by PDP for authorization (subject = provider)."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="symbolicName" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="OSGi-style Bundle-SymbolicName, e.g. 'com.example.payments.rest'. Used as the wire-identifier for the provider."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="descriptions" upperBound="-1"
        eType="#//ComponentDescription" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="DS component descriptions owned by this provider. Containment: descriptions live and die with the provider."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="implementations" upperBound="-1"
        eType="#//ServiceImplementation" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Concrete service implementations owned by this provider. Containment: ownership and authority for publish/withdraw flow from the provider that contains the implementation."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceImplementation" eSuperTypes="#//NamedElement #//VersionedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="atLeastOneInterface operationFlavorsCoverInterfaces replacesIsNotSelf cutoverGraceNonNegative authenticatedContractsHaveAScheme scopesNeedAPerCallScheme"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="A concrete realization of one or more ServiceInterfaces by a single provider, optionally reachable over one or more transport flavors. Distinct from ComponentDescription because not all implementations are DS-driven (plain Java services, hand-wired TS modules, ad-hoc Python objects). When DS-driven, componentDescription points back to the description."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="atLeastOneInterface" value="serviceInterfaces->notEmpty()"/>
      <details key="operationFlavorsCoverInterfaces" value="flavors->forAll(f | f.operationFlavors->forAll(of | serviceInterfaces->exists(si | si.operations->includes(of.operation))))"/>
      <details key="replacesIsNotSelf" value="replaces = null or replaces &lt;> self"/>
      <details key="authenticatedContractsHaveAScheme" value="flavors->forAll(f | f.securitySchemes->notEmpty() or serviceInterfaces->forAll(si | si.operations->forAll(op | (op.security &lt;> null and not op.security.authenticated) or (op.security = null and (si.security = null or not si.security.authenticated)))))"/>
      <details key="scopesNeedAPerCallScheme" value="flavors->forAll(f | f.securitySchemes->exists(s | s.kind.toString() &lt;> 'CONNECTION' and s.kind.toString() &lt;> 'API_KEY') or serviceInterfaces->forAll(si | si.operations->forAll(op | (op.security &lt;> null and op.security.scopes->isEmpty()) or (op.security = null and (si.security = null or si.security.scopes->isEmpty())))))"/>
      <details key="cutoverGraceNonNegative" value="cutoverGraceMillis >= 0"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="description" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Doc text."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="implementationId" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Language-neutral symbolic id of the backing class/module/file."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="serviceInterfaces" lowerBound="1"
        upperBound="-1" eType="#//ServiceInterface">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ServiceInterfaces this implementation satisfies. At least one. Non-containment: interfaces are owned by the catalog."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="flavors" upperBound="-1"
        eType="#//ServiceFlavor" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Transport flavors over which this implementation is reachable. Empty = local-only (no remote consumers). When publishing to RemoteServiceRegistry, MUST be non-empty (OCL invariant TODO)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="properties" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Implementation-specific properties (service.ranking, region, tenant, …). Visible to consumers via lookup filters."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="componentDescription" eType="#//ComponentDescription">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Back-link to the DS ComponentDescription, if this implementation is DS-driven. Non-containment; can be null for plain (non-DS) implementations."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="updatePolicy" lowerBound="1"
        eType="#//UpdatePolicy">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Per-implementation override of ServiceInterface.updatePolicy. UNSPECIFIED = inherit from the interface (the common case). Evaluated by the broker when a successor declaring replaces = this implementation is published. Not part of the im1 fingerprint."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="replaces" eType="#//ServiceImplementation">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The registered ServiceImplementation this one supersedes, typically the previous version under the same name. Non-containment, resolved by the broker via (name, version) like serviceInterfaces are resolved against the catalog. Null = plain publish (today's behaviour: same (name, version) is deduplicated synchronously, a different one simply coexists). Set = the effective update policy decides what happens to the predecessor: nothing (EVERGREEN), UPGRADE_AVAILABLE + drain (DEPRECATE_AND_DRAIN), or UNREGISTERING after cutoverGraceMillis (HARD_CUTOVER)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="cutoverGraceMillis" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//ELong">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="HARD_CUTOVER only: failover window in milliseconds between publishing this implementation and the broker retiring the one named in replaces. 0 / unset = broker default. Ignored for the other policies."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="capabilities" upperBound="-1"
        eType="#//Capability" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Implementation-level capabilities, valid for every flavor of this implementation (content types, encodings, tenant/region, …). Transport-specific ones belong on the ServiceFlavor. The broker derives a 'services.transport' capability per flavor from ServiceFlavor.kind automatically, so plain publishers need not declare anything here."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="tags" upperBound="-1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Tag paths the implementation asks for, e.g. 'payment/terms/instant' (#272). Only a request: the tag service assigns a tag that exists and is self-assignable, and files every other one for an administrator to accept or discard. Not part of the im1 fingerprint — tagging something does not change what it is."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceFlavor" abstract="true" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Abstract base for a transport binding. Concrete subclasses (RestFlavor, MessagingFlavor, …) add transport-specific defaults. Operation-level bindings live in operationFlavors. Extended by third-party flavor plugins."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="kind" lowerBound="1" eType="#//FlavorKind">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Discriminator that matches ConsumerCapability.supportedFlavors. Redundant with the concrete subclass but useful when filtering heterogeneous flavor lists at the registry."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="operationFlavors" upperBound="-1"
        eType="#//ServiceOperationFlavor" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Per-operation transport bindings (HTTP method+path for REST, request/reply channel for a messaging broker, …). Empty = the flavor's interface-level defaults apply to every operation."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="capabilities" upperBound="-1"
        eType="#//Capability" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Transport-level capabilities of this flavor (MQTT protocol version, QoS ceiling, TLS, supported media types, …). Added to the implementation's effective capability set when matching Requirements. The 'services.transport' capability with kind = this flavor's kind is implied and need not be listed."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="securitySchemes" upperBound="-1"
        eType="#//SecurityScheme" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="How a caller proves a principal on this transport — the HOW that satisfies the contract's SecurityRequirement. Several schemes are alternatives (OR): a caller satisfies any one of them. Empty = the flavor says nothing about proof; combined with a requirement that demands authentication, the serving node cannot serve the flavor and must refuse to, rather than run open (fail closed). Implied in the effective capability set as namespace 'services.security' with kind = each scheme's kind; not to be listed in capabilities by hand."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="RestFlavor" eSuperTypes="#//ServiceFlavor">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="HTTP/REST transport. Operations map to (HTTP method, base path + operation path) tuples; bodies are encoded with the listed content types."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="host" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Optional host (scheme://host[:port]). When null, consumers receive the host from the ServiceReference at lookup time (allows the same model to describe many deployment endpoints)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="basePath" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Path prefix shared by all operations of this flavor, e.g. '/api/v1/payment'. Operations append their own path on top."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="contentTypes" upperBound="-1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Default Accept / Content-Type values that operations inherit. Empty = 'application/json' assumed."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="MessagingFlavor" eSuperTypes="#//ServiceFlavor">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="A transport over a messaging broker, whichever protocol the broker speaks. Over messaging the API is one — publish to a channel, subscribe to a channel, a request and its answer — so one flavor describes it: where the broker is, which channel each operation is reached on, and where answers go. The protocol is the flavor's kind (MQTT, AMQP) and the scheme of its broker URLs; it decides what a channel is called (a topic with '/' levels, a routing key with '.' segments) and nothing about the shape of this class."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="brokers" lowerBound="1"
        upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="One or more broker URLs — tcp://, ssl://, ws://, wss:// for MQTT, amqp:// or amqps:// (the virtual host as the path) for AMQP. Without user or password: the flavor is announced to every consumer. Multiple brokers indicate a high-availability cluster; the client picks one and fails over."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="channel" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Base channel for incoming calls: a topic over MQTT, a routing key over AMQP. An operation is reached on &lt;channel>&lt;separator>&lt;operation name> — '/' over MQTT, '.' over AMQP — unless its MessagingOperationFlavor.channel says otherwise."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="replyChannel" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Base channel for answers. Set: a consumer listens on a subtree of its own name below it and names the exact channel in each call, which is what lets a broker's ACL say who may read which answers. Null: the flavor names no place for answers and the consumer's connection provides one — a reply channel only it reads, named in the call."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="exchange" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The exchange calls are published to, where the protocol has exchanges (AMQP). Null = the topic exchange every AMQP 0-9-1 broker declares, amq.topic. Meaningless over MQTT."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="defaultQos" lowerBound="1"
        eType="#//MessagingQos" defaultValueLiteral="AT_LEAST_ONCE">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Default QoS for operations. Per-operation override possible via MessagingOperationFlavor.qos."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceOperationFlavor" abstract="true"
      eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Abstract transport-binding refinement for a single operation. Concrete subclasses (RestOperationFlavor, MessagingOperationFlavor) add transport-specific fields."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="operation" lowerBound="1"
        eType="#//ServiceOperation">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The ServiceOperation this flavor binding applies to. Non-containment: the operation is owned by its ServiceInterface."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="consumes" upperBound="-1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Content-Types of accepted request bodies. Overrides the flavor-level default for this operation."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="produces" upperBound="-1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Content-Types of produced response bodies. Overrides the flavor-level default for this operation."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="RestOperationFlavor" eSuperTypes="#//ServiceOperationFlavor">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="bindingsReferenceOperationParameters oneBindingPerParameter pathBindingsNeedPath exceptionBindingsReferenceOperationExceptions oneBindingPerException"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="REST binding for one operation: HTTP method + path under the RestFlavor.basePath + expected success status codes + optional per-parameter wire placement (parameterBindings) + the status a declared error travels as (exceptionBindings). An operation whose return value is a stream (Delivery::STREAM or Delivery::BROADCAST) is served as Server-Sent Events: a STREAM as the response to the call, one event per value, ended by the provider or by the caller closing the connection; a BROADCAST to every open subscription, at the provider's pace, each receiver buffering by its overflow policy."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="bindingsReferenceOperationParameters" value="parameterBindings->forAll(b | operation.parameters->includes(b.parameter))"/>
      <details key="oneBindingPerParameter" value="parameterBindings->isUnique(b | b.parameter)"/>
      <details key="pathBindingsNeedPath" value="parameterBindings->forAll(b | b.binding.toString() &lt;> 'PATH' or path &lt;> null)"/>
      <details key="exceptionBindingsReferenceOperationExceptions" value="exceptionBindings->forAll(b | operation.exceptions->includes(b.exception))"/>
      <details key="oneBindingPerException" value="exceptionBindings->isUnique(b | b.exception)"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="method" lowerBound="1"
        eType="#//HttpMethod">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="HTTP method (GET, POST, …)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="path" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Path appended to RestFlavor.basePath. Null = operation lives directly at basePath. Path templates ('/payments/{id}') are allowed; the framework substitutes path parameters by name from the operation's Parameters."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="returnCodes"
        upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="HTTP status codes that count as a successful response (typically [200] or [200, 204]). Any other status is mapped to one of the operation's ServiceExceptions. Empty = [200]: that is how the dispatcher, the resource template and the fingerprint read it, and how every publisher that never names a code is to be read."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="parameterBindings" upperBound="-1"
        eType="#//RestParameterBinding" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Where each Parameter of the operation travels on the wire. Lets a REST binding express GET /payments/{id}?currency=EUR with a tenant header instead of forcing everything into the body (OPEN_ISSUES W3). A parameter without an entry keeps the convention the SDKs used before the bindings were driven: a single EObject is the payload, anything else a query parameter. The model names BODY as the default, but there is no encoding for several primitive arguments in one payload, so an undeclared parameter travels the older way until that wire shape exists."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="exceptionBindings" upperBound="-1"
        eType="#//RestExceptionBinding" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Which HTTP status each declared error of the operation travels as. returnCodes says which statuses mean success; this says what the others mean. An exception without an entry is a 500 — it is still the exception it is, just without a status of its own. Transport-specific by design, like ParameterBinding: it lives in the flavor layer, so a status change never moves a contract address, and an MQTT flavor answers with a reason code instead."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="RestParameterBinding">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Wire placement of one operation Parameter inside a RestOperationFlavor. Owned by the flavor, so it is implementation-specific (im1 layer) and never touches the catalog contract (sd1)."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="parameter" lowerBound="1"
        eType="#//Parameter">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The Parameter of the bound ServiceOperation. Non-containment: parameters are owned by the catalog operation, same resolution rule as ServiceOperationFlavor.operation."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="binding" lowerBound="1"
        eType="#//ParameterBinding">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="BODY / QUERY / HEADER / PATH. PATH requires a matching '{parameterName}' segment in RestOperationFlavor.path; the broker checks that on publish (the static OCL only checks that a path exists)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="wireName" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Name used on the wire when it differs from the Parameter name: query key, header name ('X-Tenant') or path template variable. Null = the Parameter name."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="RestExceptionBinding">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="The HTTP status one declared ServiceException of an operation travels as. Owned by the flavor, so it is implementation-specific (im1 layer) and never touches the catalog contract (sd1) — the same layering as RestParameterBinding. Without such a binding an error is a 500."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="exception" lowerBound="1"
        eType="#//ServiceException">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The declared error of the bound ServiceOperation. Non-containment: exceptions are owned by the catalog ServiceInterface, same resolution rule as RestParameterBinding.parameter."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="status" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt" defaultValueLiteral="500">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="HTTP status this error is answered with, e.g. 409 for a conflict or 404 for something not found. A plain int rather than an enum: the set of codes in use is not ours to close, and a provider that answers with 418 is stating a fact, not asking permission."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="MessagingOperationFlavor" eSuperTypes="#//ServiceOperationFlavor">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="How one operation is reached over a messaging broker. Each value overrides the MessagingFlavor default when set."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="channel" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The full channel of this operation. Null = &lt;MessagingFlavor.channel>&lt;separator>&lt;operation name>."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="replyChannel" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Overrides MessagingFlavor.replyChannel for this operation."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="qos" unsettable="true"
        eType="#//MessagingQos">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Overrides MessagingFlavor.defaultQos for this operation. Unsettable, and that is what makes the override expressible at all (issue #81): without it EMF reports the enum's first literal for an operation that said nothing, and the flavor default could never apply."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="SecurityRequirement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="scopesImplyAuthenticated"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="The WHAT of security: what a caller must present before an operation runs. Transport-neutral and part of the contract (ServiceInterface.security, ServiceOperation.security), unlike a SecurityScheme, which is the HOW and lives on the flavor. Scopes are the contract's vocabulary, as in OpenAPI: a name the caller's credential must carry. Mapping a scope to roles, groups or clients is the identity provider's business and never touches the document. What this class cannot say, by design: object-level rules such as 'only the registration you published' or 'only your own session' — those stay with the serving code, the way row-level rules stay with a database."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="scopesImplyAuthenticated" value="scopes->isEmpty() or authenticated"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="authenticated" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="True = the caller must be an authenticated principal; an anonymous call is refused before the operation runs. False with scopes present is a contradiction and invalid."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="scopes" upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Scope names the caller's credential must carry, ALL of them (AND). Alternatives are expressed as separate operations or separate contracts, not here. Empty with authenticated = true means 'any authenticated principal'. Spelled the way the identity provider will see them, e.g. 'payment:write', so the document is what a scope-to-role mapping is generated from."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="SecurityScheme" abstract="true" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="The HOW of security: one way a caller proves a principal on one transport. Abstract base extended like ServiceFlavor — concrete subclasses here, further ones by third parties. Contained by the flavor (ServiceFlavor.securitySchemes), because proof is a property of the wire: the same contract may be served with a bearer token over REST and with the connection's identity over MQTT. The name identifies the scheme within the flavor, like an OpenAPI securitySchemes key. Which credentials a CALLER uses to satisfy a scheme is configuration of the calling node and never part of any document."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="kind" lowerBound="1" eType="#//SecuritySchemeKind">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Discriminator, redundant with the concrete subclass; this is what the implied 'services.security' capability carries and what a consumer filters on."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="BearerTokenScheme" eSuperTypes="#//SecurityScheme">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="An OAuth 2.0 / OpenID Connect bearer token (RFC 6750), the backend-to-backend case being a client-credentials token of the calling node. Over REST it travels in the Authorization header; over MQTT 5 as a user property of the request message, the connection's own authentication being the messaging broker's business (ConnectionScheme). The serving node verifies signature, issuer, audience and lifetime itself on every call, whether or not something in front of it already did (defense in depth). The principal is the token's subject."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="issuer" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The expected 'iss' claim — the identity provider (realm) the serving node trusts. Required: a scheme without an issuer cannot be verified and is invalid."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="audiences" upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Accepted 'aud' values; the token must carry at least one of them. This is what stops a token minted for the broker from being replayed against a provider, or one tenant's token against another's node. Empty = the serving node's configured audience applies."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="jwksUri" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Where the verifier fetches the signing keys. Null = discovered from the issuer's well-known configuration."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="scopeClaim" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The claim that carries the scopes of SecurityRequirement.scopes, as the identity provider spells it: 'scope' (space-separated, the OAuth default) or e.g. 'roles'. Null = 'scope'."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="MutualTlsScheme" eSuperTypes="#//SecurityScheme">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="The caller proves itself with a client certificate on the TLS connection; the principal is the certificate's subject. Scopes of a SecurityRequirement are then taken from the serving node's mapping of certificate subjects, not from the wire."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="trustedIssuers" upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Distinguished names of the certificate authorities whose client certificates are accepted. Empty = the serving node's trust store decides."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ConnectionScheme" eSuperTypes="#//SecurityScheme">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Identity is established once per connection and enforced OUTSIDE the service: a messaging broker's authentication and ACL on the request and response topic trees (the consumer segment of a response topic is bound to the connection's identity, which is why request and response live in separate trees, #98), or a gateway that terminates authentication in front of a REST node. The serving node verifies nothing per call and this scheme says so explicitly, so that a document without any scheme is never mistaken for this one. Scopes cannot be checked per call under this scheme; a requirement that names scopes is therefore not satisfiable by it alone."/>
    </eAnnotations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ApiKeyScheme" eSuperTypes="#//SecurityScheme">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="The caller presents a key the endpoint issued to it, in a header, a query parameter or a cookie — OpenAPI's apiKey scheme (#299). Describes endpoints that are not Fennec Services nodes, such as those a bridge announces; a Fennec Services node never serves with it, and a flavor whose only scheme is an API key is refused rather than served open. Which key a caller presents is configuration of the calling node (ApiKeySupplier), never part of a document. A key identifies a caller and carries no scopes: a requirement that names scopes is not satisfiable by it alone, as with a ConnectionScheme."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="in" lowerBound="1" eType="#//ApiKeyLocation">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Where the key travels."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="parameterName" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The name of the header, query parameter or cookie that carries the key, e.g. 'X-API-Key' or 'api_key'. Required: without it a caller cannot tell where to put the key."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="Principal">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="The WHO: an authenticated identity as the broker or a serving node established it from a verified credential — never taken from a request body, a path segment or a self-declared header. Contrast with the origin token (ClientOrigin, #125): that is an audit label a client chooses, and it stays one. A principal is runtime state like the registration or session it hangs on; it is in no catalog document and in no snapshot."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="subject" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Who: the credential's subject — the OIDC 'sub' of a bearer token, the subject of a client certificate. For a node this is its client identity, and it is what consumerId, the consumer segment of an MQTT response topic and a provider's claim of authorship are checked against."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="issuer" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Who vouched for it: the token's 'iss' or the certificate issuer. Together with subject it is the identity; the same subject from another issuer is somebody else."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="scopes" upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The scopes the credential carried, as verified. Kept so that an authorization decision after the call — a drain, an event delivery — can be made without the credential still being at hand."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceReference">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Consumer-side handle to a registered service, equivalent to org.osgi.framework.ServiceReference. The id is the language-neutral counterpart of OSGi service.id (UUID rather than long). Properties are typed (Property containments) instead of an untyped map."/>
    </eAnnotations>
    <eOperations name="getProperty" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EJavaObject">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Looks up a property value by key. Returns null when no property with that name exists. Return type is EJavaObject because the concrete value type depends on the Property subclass."/>
        <details key="body" value="for (Property property : getProperties()) {&#xA;&#x9;if (key != null &amp;&amp; key.equals(property.getName())) {&#xA;&#x9;&#x9;&lt;%org.eclipse.emf.ecore.EStructuralFeature%> value = property.eClass().getEStructuralFeature(&quot;value&quot;);&#xA;&#x9;&#x9;return value == null ? null : property.eGet(value);&#xA;&#x9;}&#xA;}&#xA;return null;"/>
      </eAnnotations>
      <eParameters name="key" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Property name. Case-sensitive."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="getPropertyKeys" upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Returns the names of all defined properties, in undefined order. Empty list if no properties are set."/>
        <details key="body" value="&lt;%org.eclipse.emf.common.util.EList%>&lt;String> keys = new &lt;%org.eclipse.emf.common.util.BasicEList%>&lt;String>();&#xA;for (Property property : getProperties()) {&#xA;&#x9;if (property.getName() != null) {&#xA;&#x9;&#x9;keys.add(property.getName());&#xA;&#x9;}&#xA;}&#xA;return keys;"/>
      </eAnnotations>
    </eOperations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="id" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString"
        iD="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="UUID assigned by the registry at registration time. Replaces OSGi 'service.id: long' to remain stable across processes."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="properties" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Service properties at the time of registration / last setProperties call. Includes both framework properties (service.id, service.ranking, …) and provider-supplied properties."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="provider" lowerBound="1"
        eType="#//ServiceProvider">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Provider that registered the service. Replaces OSGi 'bundle: long'."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="registration" eType="#//ServiceRegistration"
        transient="true" eOpposite="#//ServiceRegistration/reference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Provider-side handle on the same service, paired via eOpposite. Null only during the brief window between unregister() and removal. TRANSIENT: broker-side registrations are runtime handles without a containment home in the persisted registry — a serialized link would tear every snapshot apart."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceRegistration">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="unregisteredNotInRegistry"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Provider-side handle to a registered service, equivalent to org.osgi.framework.ServiceRegistration. The provider holds onto this to unregister later or to modify properties."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="unregisteredNotInRegistry" value="not unregistered or LocalServiceRegistry.allInstances()->forAll(r | not r.registrations->includes(self))"/>
    </eAnnotations>
    <eOperations name="unregister">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Removes the service from the registry. Fires UNREGISTERING BEFORE removal (OSGi semantics, consumers get one last chance to release the service). Then removes from registry and propagates withdrawal to the Remote Registry asynchronously."/>
      </eAnnotations>
    </eOperations>
    <eOperations name="setProperties">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Replaces the property set on the registration. Fires MODIFIED to listeners whose filter still matches, MODIFIED_ENDMATCH to listeners whose filter no longer matches."/>
      </eAnnotations>
      <eParameters name="props" upperBound="-1" eType="#//Property">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The new property set. Empty list = clear all provider-supplied properties (framework properties remain)."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="reference" lowerBound="1"
        eType="#//ServiceReference" transient="true" eOpposite="#//ServiceReference/registration">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Consumer-side view of the same service, paired via eOpposite. Both Registration and Reference are owned (containment) by the LocalServiceRegistry, not by each other."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="unregistered" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean" defaultValueLiteral="false">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Becomes true after unregister() has run. Operations on an unregistered registration are no-ops (OCL TODO: forbid in references list of the registry once true)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="provider" lowerBound="1"
        eType="#//ServiceProvider">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The provider that materialised this registration by publishing the implementation (ACQUISITION.md par.8). Non-containment: the registration records the fact, it does not own the provider. Replaces the broker-internal implByRegistration side-map."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="implementation" lowerBound="1"
        eType="#//ServiceImplementation">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The published implementation this registration stands for. Non-containment — the implementation stays contained in its provider."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="usingSessions" upperBound="-1"
        eType="#//ConsumerSession" transient="true" eOpposite="#//ConsumerSession/acquisitions">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Derived view of the acquisition relation (ACQUISITION.md par.3): the sessions currently holding a lease on this registration. The OWNING side is ConsumerSession.acquisitions — the lease lifecycle follows the consumer. The usage count is a query (usingSessions size), never stored: stored counters drift on consumer crash. TRANSIENT by design: sessions are runtime state outside the persisted resource — a serialized link would tear every registry save/copy apart (not contained in a resource)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="publishedBy" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Which system published this registration, as the client origin token 'label/runtimeId' (issue #125). Written by the broker from the X-DDSR-Origin header of the publish call and carried by a modify in place, so the field always names the system responsible for what is registered now. Runtime state, like the registration itself: registrations are in no snapshot and in no wire document, so this field alone could be written but never read back. It is therefore PROJECTED onto the reference as the property ddsr.origin, which is where a lookup, an event and an auditor can see it — one source, one projection. After a broker restart the providers re-publish and the field is written again. A withdraw has no counterpart here: the registration is gone with it, and only the broker log keeps that."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="principal"
        eType="#//Principal" containment="true" transient="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Who published this registration, as verified by the broker (S2). The provider's symbolicName and the origin token are claims; this is what they are checked against. withdraw, modify and heartbeat are accepted only from the same principal — the object-level rule no contract can state. Null only on a broker that runs without authentication, which is a deployment's explicit choice, never a default. TRANSIENT like acquisitions: never on the wire in either direction — a client cannot assert it in a document it sends, and a document returned to a client does not carry it. An auditor sees it, like publishedBy, only through a projection the broker chooses."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="domain" transient="true" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The tenant or topology this registration belongs to. Registrations and sessions are domain-bound, contracts are not: the same ServiceInterface may be served in several domains. A lookup only ever sees the registrations of the caller's domain, and an event only reaches the sessions of its domain. Taken by the broker from the verified credential (an audience or a claim), never from the document. Null = the broker's single default domain. TRANSIENT like acquisitions: never on the wire in either direction — a client cannot assert it in a document it sends, and a document returned to a client does not carry it. An auditor sees it, like publishedBy, only through a projection the broker chooses."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="consumerCount" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt"
        changeable="false" volatile="true" transient="true" derived="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Derived usage count (ACQUISITION.md par.9): the number of sessions currently holding a lease. Computed via the OCL setting delegate — never stored (stored counters drift on consumer crash). Runtime-only like the relation it derives from: volatile/transient, requires the Fennec OCL engine to be present; without a registered delegate factory the getter fails rather than lying."/>
      </eAnnotations>
      <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
        <details key="derivation" value="self.usingSessions->size()"/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ConsumerSession">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Consumer-side counterpart of ServiceRegistration (ACQUISITION.md): the session OWNS the acquisition leases, because their lifecycle follows the consumer — one heartbeat renews all of them, one shutdown or crash releases all of them. Maintained by an idempotent full-replace (PUT /consumers/{consumerId}); a lease expires after 2x the renewal interval. Acquisition is a cooperative protocol, not enforcement: invocation runs peer-to-peer past the broker."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="consumerId" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The identity the consumer calls itself by, and one name for three things: this session, the consumer segment of its MQTT response topics, and — on an authenticated broker — the subject of its principal. The broker refuses a PUT whose id is not the caller's own (ACQUISITION.md par.7), which closes the session-takeover hole of an unauthenticated id."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="origin" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Where the consumer behind this session came from, as the client origin token 'label/runtimeId' (issue #125). The consumerId says WHO claims to be calling and is chosen by the client; this says which deployment and which run of it the call actually reached the broker from. Session-scoped by construction: the runtime id half is the framework UUID, so it is new after every restart and identifies no person and no durable machine."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="principal"
        eType="#//Principal" containment="true" transient="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The verified identity behind this session (S2). The session is bound to it: only the same principal renews or deletes it, and what is served to it — lookups, events — is filtered by its domain. Null only on a broker that runs without authentication. TRANSIENT like acquisitions: never on the wire in either direction — a client cannot assert it in a document it sends, and a document returned to a client does not carry it. An auditor sees it, like publishedBy, only through a projection the broker chooses."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="domain" transient="true" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The tenant or topology this consumer acts in, taken from its verified credential; see ServiceRegistration.domain. Null = the broker's single default domain. TRANSIENT like acquisitions: never on the wire in either direction — a client cannot assert it in a document it sends, and a document returned to a client does not carry it. An auditor sees it, like publishedBy, only through a projection the broker chooses."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="lastRenewal" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDate">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Broker-side timestamp of the last session PUT. The lease of every acquisition expires after 2x the renewal interval without one."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="capabilities" eType="#//ConsumerCapability"
        containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="What this consumer can speak (flavors, greediness, ...). Owned by the session so lookups and drain decisions can consult it without a separate transport."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="acquisitions" upperBound="-1"
        eType="#//ServiceRegistration" transient="true" eOpposite="#//ServiceRegistration/usingSessions">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The registrations this consumer claims to be using — the OWNING side of the acquisition relation. Points at the stable ServiceRegistration, not at the ServiceReference: references are the wire artefact and their ids regenerate on broker restart. Over-claiming is harmless (delays drain), under-claiming only hurts the consumer itself (loses drain protection). TRANSIENT: the wire form of a session carries sibling ServiceReference id-stubs instead (same convention as publish)."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ComponentConfiguration" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="failureOnlyWhenFailed"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Runtime instance of a ComponentDescription with resolved configuration and references. Models org.osgi.service.component.runtime.dto.ComponentConfigurationDTO. The id attribute carries OSGi component.id; it is intentionally NOT marked iD=true because NamedElement.name is already the XMI identifier."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="failureOnlyWhenFailed" value="(state.toString() = 'FAILED_ACTIVATION') = (failure &lt;> null)"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="id" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="OSGi component.id, runtime-assigned. Unique within the LocalServiceRegistry but not necessarily across the federation."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="description" lowerBound="1"
        eType="#//ComponentDescription">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The ComponentDescription this configuration is an instance of. Non-containment."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="state" lowerBound="1" eType="#//ComponentState">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Current lifecycle state. The Java/TS DDSR runtime MUST agree on the same transitions for the same observable events (NFR-Behavioral-Parity)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="properties" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Effective properties at this point in time (Description.properties merged with Configuration Admin overrides)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="satisfiedReferences" upperBound="-1"
        eType="#//SatisfiedReference" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ComponentReferences whose cardinality is currently satisfied."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="unsatisfiedReferences"
        upperBound="-1" eType="#//UnsatisfiedReference" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ComponentReferences whose cardinality is not currently met (the reason the configuration is UNSATISFIED_REFERENCE, if applicable)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="failure" eType="#//Diagnostic"
        containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Structured failure information when state = FAILED_ACTIVATION. Must be null in any other state (OCL invariant TODO)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="service" eType="#//ServiceReference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The ServiceReference the configuration publishes when ACTIVE. Null if the component is not a service publisher (e.g. immediate=true with no provided service)."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="SatisfiedReference">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Snapshot of a satisfied ComponentReference at runtime: the declared reference name plus the actual ServiceReferences currently bound."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="name" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ComponentReference.name this snapshot belongs to."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="target" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="LDAP target filter that was effective at binding time."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="boundServices" upperBound="-1"
        eType="#//ServiceReference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Currently bound ServiceReferences."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="UnsatisfiedReference">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Snapshot of a ComponentReference that does not meet its cardinality. Lists candidate target services (may be empty) so operators can see which targets exist but were rejected, e.g. by a target filter."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="name" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="ComponentReference.name this snapshot belongs to."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="target" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="LDAP target filter in effect."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="targetServices" upperBound="-1"
        eType="#//ServiceReference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Services that match the interface but did not satisfy the cardinality / filter / scope. May be empty."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="Diagnostic">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Language-neutral diagnostic record. Structure follows the standard Diagnostic pattern (severity / message / source / code / data / children) so EMF-shaped tooling on the Java side feels native, but it is DDSR's own EClass so TypeScript and Python implementations are not bound to any host-language Diagnostic runtime. Diagnostics nest (children) to carry causation chains."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="severity" lowerBound="1"
        eType="#//DiagnosticSeverity" defaultValueLiteral="OK">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Severity of this diagnostic. An aggregate diagnostic typically carries the maximum severity of its children."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="message" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Human-readable description of the diagnostic. Should be plain text; structured data goes in data."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="source" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Originating subsystem identifier, e.g. 'org.gecko.ddsr.runtime'. Useful when diagnostics from multiple sources are aggregated."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="code" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt"
        defaultValueLiteral="0">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Stable numeric code, source-namespaced. 0 = unclassified."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="data" upperBound="-1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Stringified contextual data. EMF's Diagnostic uses List&lt;Object> here; DDSR uses strings to stay language-neutral on the wire."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="children" upperBound="-1"
        eType="#//Diagnostic" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Causation chain (nested diagnostics). Empty for atomic diagnostics."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceEvent">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Notification about a service lifecycle change. Models org.osgi.framework.ServiceEvent. Delivered synchronously to local ServiceListeners; the Remote Registry sync mechanism may deliver an asynchronous echo across the federation (see REQUIREMENTS §8 Q1)."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="type" lowerBound="1" eType="#//ServiceEventType">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Which lifecycle transition this event reports."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="reference" lowerBound="1"
        eType="#//ServiceReference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The service the event is about."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="timestamp" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDate">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="When the event was generated. Optional in OSGi semantics; useful for audit trails and event-stream ordering across the federation."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="reasonCode" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Why the transition happened; lets a consumer tell 'gone for good' from 'replaced' from 'parked'. Short stable upper-case token, null for plain REGISTERED / MODIFIED. Broker vocabulary: WITHDRAWN (provider withdrew), REPLACED (same (name, version) republished, or DEPRECATE_AND_DRAIN drain finished), CUTOVER (HARD_CUTOVER grace elapsed), COLDIFIED (idle sweep moved the entry to the cold cache, it is still discoverable and rehydrates on demand), SESSION_EXPIRED, PROVIDER_LOST. Free-form so transports and future policies can add tokens without a model change."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceListener" abstract="true" interface="true">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Interface a consumer implements to receive ServiceEvents. Equivalent to org.osgi.framework.ServiceListener."/>
    </eAnnotations>
    <eOperations name="serviceChanged">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Called by the registry for each ServiceEvent that matches this listener's filter. The framework guarantees that this is called synchronously relative to the operation that produced the event (so consumers see REGISTERED before the registering operation returns)."/>
      </eAnnotations>
      <eParameters name="event" eType="#//ServiceEvent">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The event being delivered. Non-null."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="filter" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Optional LDAP filter limiting which services trigger serviceChanged. Null = receive events for all services."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceRegistry" abstract="true" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Abstract registry base. Holds the shared lookup operations that work the same for local and remote registries. Concrete subclasses are LocalServiceRegistry (in-process, OSGi-like) and RemoteServiceRegistry (the central broker holding the API catalog and global implementation index)."/>
    </eAnnotations>
    <eOperations name="getServiceReference" eType="#//ServiceReference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Returns one ServiceReference for the given interface, picking by service.ranking (descending) and service.id (ascending) on tie. Null if no match."/>
      </eAnnotations>
      <eParameters name="interfaceName" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="ServiceInterface.name."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="getServiceReferences" upperBound="-1" eType="#//ServiceReference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Returns all matching ServiceReferences ordered by ranking. Honors the consumer's flavor capability — references whose ServiceImplementation has no flavor in capability.supportedFlavors are filtered out."/>
      </eAnnotations>
      <eParameters name="interfaceName" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="ServiceInterface.name."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="filter" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="LDAP filter over service properties. Null = no filter."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="capability" eType="#//ConsumerCapability">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Consumer's capability bag (supported flavors etc.). For purely in-process lookup on a LocalServiceRegistry this can be null (no flavor filtering needed)."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="getAllServiceReferences" upperBound="-1" eType="#//ServiceReference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Like getServiceReferences but ignores ServiceReference visibility constraints (returns even references the caller would not normally see, e.g. across PDP boundaries). Use for administrative tooling and audit."/>
      </eAnnotations>
      <eParameters name="interfaceName" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="ServiceInterface.name."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="filter" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="LDAP filter. Null = no filter."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="capability" eType="#//ConsumerCapability">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Consumer's capability bag. Null permitted in administrative context."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="addServiceListener">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Registers a listener. Idempotent: adding the same listener twice is a no-op."/>
      </eAnnotations>
      <eParameters name="listener" eType="#//ServiceListener">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Listener to add. Non-null."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="removeServiceListener">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Removes a listener. No-op if not registered."/>
      </eAnnotations>
      <eParameters name="listener" eType="#//ServiceListener">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Listener to remove. Non-null."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="kind" lowerBound="1" eType="#//RegistryKind">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Discriminator. Duplicates the subclass relationship but simplifies filtering of heterogeneous registry lists."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="publishHooks" upperBound="-1"
        eType="#//PublishHook">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Plugged-in PublishHook implementations. Consulted in order before publishImplementation / withdrawImplementation accepts a request; if any hook returns a Diagnostic of severity ERROR or CANCEL, the action is rejected and the diagnostic is propagated. Non-containment because hook implementations are usually owned by the integrator's adapter component."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="discoveryHooks" upperBound="-1"
        eType="#//DiscoveryHook">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Plugged-in DiscoveryHook implementations. Consulted in order before lookup / subscribe operations and to filter result lists."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="distributionHooks" upperBound="-1"
        eType="#//DistributionHook">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Plugged-in DistributionHook implementations. Consulted in order whenever an event crosses the local↔remote boundary (outbound from local, inbound from broker)."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="LocalServiceRegistry" eSuperTypes="#//ServiceRegistry">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="In-process registry. Owns local registrations and listeners, runs the synchronous lifecycle/event semantics, and (when 'remote' is set) propagates registrations to the Remote Registry asynchronously."/>
    </eAnnotations>
    <eOperations name="registerService" eType="#//ServiceRegistration">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Provider-facing registration entry point. Step order (REQUIREMENTS FR-Lifecycle-Register): (1) validate against catalog if remote is non-null; (2) allocate service.id and create ServiceReference; (3) add to local references/registrations synchronously; (4) deliver REGISTERED to matching local listeners synchronously, before returning; (5) hand off to async worker that publishes to remote (with retry)."/>
      </eAnnotations>
      <eParameters name="provider" eType="#//ServiceProvider">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The provider that owns the registration. Used for PDP subject and as the back-link from ServiceReference.provider."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="implementation" eType="#//ServiceImplementation">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The implementation being registered. Its serviceInterfaces and flavors are advertised in the resulting ServiceReference."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="props" upperBound="-1" eType="#//Property">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Additional properties at registration time, merged on top of implementation.properties."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="fireServiceEvent">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Delivers an event to local listeners that match its filter. Synchronous; returns when all listeners have been notified."/>
      </eAnnotations>
      <eParameters name="event" eType="#//ServiceEvent">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The event to deliver."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="references" upperBound="-1"
        eType="#//ServiceReference" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="All locally registered service references."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="registrations" upperBound="-1"
        eType="#//ServiceRegistration" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Provider-side handles paired with each reference via eOpposite."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="sessions" upperBound="-1"
        eType="#//ConsumerSession" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Consumer sessions holding acquisition leases (ACQUISITION.md par.3/par.4). Runtime state by design: sessions are deliberately NOT persisted to the broker snapshot — after a broker restart consumers rebuild them via their regular session PUTs (FR-Sync-Reconnect philosophy)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="configurations" upperBound="-1"
        eType="#//ComponentConfiguration" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Active component configurations (instances of declared components)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="providers" upperBound="-1"
        eType="#//ServiceProvider" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Providers known to this local registry."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="listeners" upperBound="-1"
        eType="#//ServiceListener">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Registered listeners (non-containment because listeners are typically owned by the consumer that wrote them)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="remote" eType="#//RemoteServiceRegistry">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The Remote Registry this local registry is connected to, if any. Null = standalone (no federation, no catalog lookup, no remote publication)."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="connectionState" lowerBound="1"
        eType="#//ConnectionState" defaultValueLiteral="OFFLINE">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Health of the link to the Remote Registry. Consumers can read this to know whether lookup results are live (CONNECTED) or possibly stale (DEGRADED / OFFLINE). While DEGRADED or OFFLINE, reads are served from the last known snapshot+event-replay and writes (publishImplementation, withdrawImplementation, catalog mutations) are rejected with a Diagnostic. On reconnect, the registry pulls a fresh snapshot and synthesises ServiceEvents for the diff so local listeners see a consistent transition."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="RemoteServiceRegistry" eSuperTypes="#//ServiceRegistry">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="publishedImplsHaveFlavor publishedImplsReferenceCatalog publishedImplsOwnedByListedProvider"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="The central Broker. Holds the API catalog (ServiceInterface containments) and the global implementation index (non-containment references back to ServiceImplementations that live under their providers). Provider/consumer wire traffic does NOT flow through here — only directory traffic."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="publishedImplsHaveFlavor" value="implementations->forAll(i | i.flavors->notEmpty())"/>
      <details key="publishedImplsReferenceCatalog" value="implementations->forAll(i | i.serviceInterfaces->forAll(si | catalog->includes(si)))"/>
      <details key="publishedImplsOwnedByListedProvider" value="implementations->forAll(i | providers->exists(p | p.implementations->includes(i)))"/>
    </eAnnotations>
    <eOperations name="publishImplementation" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Adds an implementation to the global index. Validates that all referenced ServiceInterfaces exist in the catalog. Authorization flows through the PublishHook chain. If any of the referenced ServiceInterfaces has status = DEPRECATED, the call succeeds but the returned Diagnostic carries severity = WARNING with the deprecationReason (so the provider knows it is publishing against a deprecated interface). Returns OK (severity) on plain success."/>
      </eAnnotations>
      <eParameters name="provider" eType="#//ServiceProvider">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The owning provider. Used as PDP subject."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="implementation" eType="#//ServiceImplementation">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The implementation to publish. MUST be contained in 'provider.implementations'."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="withdrawImplementation" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Symmetric to publishImplementation. The provider parameter is required so that PDP authorization, audit logging, and ownership checks (implementation must belong to provider) can run unambiguously, even though the implementation's container is reachable via eContainer()."/>
      </eAnnotations>
      <eParameters name="provider" eType="#//ServiceProvider">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The provider that owns the implementation. Authority and audit subject."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="implementation" eType="#//ServiceImplementation">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The implementation to withdraw. MUST be contained in 'provider.implementations' (OCL invariant)."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="addCatalogEntry" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Adds a new ServiceInterface to the catalog. Authorization flows through the PDP — typically only the Governance officer is permitted. On success, triggers the Code Publisher to emit JAR / npm / wheel artifacts (REQUIREMENTS FR-CodeDist-Publisher)."/>
      </eAnnotations>
      <eParameters name="serviceInterface" eType="#//ServiceInterface">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The interface to add."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="requestor" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Identity that requested the change. Used as PDP subject."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="deprecateCatalogEntry" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Soft-deprecation. Sets status = DEPRECATED on the ServiceInterface; optionally records deprecationReason and replacedBy. Existing ServiceImplementations stay live, lookups continue to resolve, ServiceListeners continue to fire. Subsequent publishImplementation calls against this interface succeed but return a WARNING diagnostic that consumers can inspect. The transition is one-way: once DEPRECATED, the entry cannot return to ACTIVE — a revival is a new ServiceInterface entry."/>
      </eAnnotations>
      <eParameters name="serviceInterface" eType="#//ServiceInterface">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The interface to deprecate."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="requestor" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Identity that requested the change."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eOperations name="removeCatalogEntry" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Strict-Reject removal. Refuses with Diagnostic(severity=ERROR, code=CATALOG_HAS_LIVE_IMPLS) as long as ANY ServiceImplementation in the registry references the interface. The governance officer must first ensure all providers have withdrawn their implementations (typically: deprecate the interface, wait for the migration window, then remove). Returns OK only when the catalog entry is gone."/>
      </eAnnotations>
      <eParameters name="serviceInterface" eType="#//ServiceInterface">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="The interface to remove."/>
        </eAnnotations>
      </eParameters>
      <eParameters name="requestor" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
        <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
          <details key="documentation" value="Identity that requested the change."/>
        </eAnnotations>
      </eParameters>
    </eOperations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="endpoint" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Address clients connect to (e.g. cluster VIP). May be null on the server side instance."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="catalog" upperBound="-1"
        eType="#//ServiceInterface" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The curated API catalog. Mutations go through addCatalogEntry / deprecateCatalogEntry / removeCatalogEntry, all of which flow through the PDP."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="implementations" upperBound="-1"
        eType="#//ServiceImplementation">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Index of currently published implementations. Non-containment: each implementation is owned (containment) by its ServiceProvider."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="providers" upperBound="-1"
        eType="#//ServiceProvider">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Providers known to the broker. Non-containment: providers also live under their LocalServiceRegistry."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="Capability">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="attributeNamesUnique"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Something a ServiceImplementation or ServiceFlavor offers, modelled like an OSGi Provide-Capability: a namespace plus typed attributes. Matched against Requirement entries of a ConsumerCapability at lookup time (docs/WIRE_CHANNELS.md §6): a Requirement is satisfied when a Capability with the same namespace exists whose attributes match the Requirement's LDAP filter. The effective capability set of an implementation is its own capabilities plus those of its flavors. Namespace conventions (proposal, extensible): 'services.transport' with attributes kind (REST|MQTT) and version; 'services.contentType' with type; 'services.encoding' with format (XMI|JSON). Providers may add their own namespaces ('acme.region')."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="attributeNamesUnique" value="attributes->isUnique(a | a.name)"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="namespace" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Capability namespace, dotted lower-case ('services.transport'). Matching is exact and case-sensitive."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="attributes" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Typed attributes of the capability (the same Property hierarchy the registry already evaluates LDAP filters against). Property.name is the attribute key; keys are unique within one capability. An empty list means 'present, no further detail' and satisfies any Requirement in the namespace that carries no filter."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="Requirement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Something a consumer needs from a candidate implementation, modelled like an OSGi Require-Capability. Satisfied when the candidate's effective capability set contains a Capability in the same namespace whose attributes match filter (null filter = namespace presence is enough). All requirements of a ConsumerCapability must be satisfied for a ServiceReference to be returned by getServiceReferences; getAllServiceReferences ignores requirements like it ignores supportedFlavors."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="namespace" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Namespace to look for, matched exactly against Capability.namespace."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="filter" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="OSGi/LDAP filter evaluated against the attributes of a Capability in the namespace, e.g. '(&amp;(kind=MQTT)(version>=5))' or '(type=application/*)'. Null = any capability in the namespace satisfies the requirement."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="optional" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="OSGi resolution:=optional. False (default) = hard requirement, unmatched candidates are dropped. True = preference: candidates that satisfy it rank before candidates that do not, none is dropped."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ConsumerCapability">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Bag of capabilities a consumer attaches to a lookup. NOT persistent — created per request and passed through getServiceReferences / getAllServiceReferences. The registry uses supportedFlavors and requirements to filter implementations the consumer cannot actually invoke; supportedFlavors is the coarse transport switch, requirements the general mechanism (a supportedFlavors entry REST is equivalent to a requirement 'services.transport' with filter '(kind=REST)')."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="consumerId" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Optional consumer identity (auditing, policy). Null = anonymous."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="supportedFlavors" lowerBound="1"
        upperBound="-1" eType="#//FlavorKind">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Flavors the consumer can invoke. At least one — a consumer without any flavor client plugin cannot consume anything."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="properties" upperBound="-1"
        eType="#//Property" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Additional capability hints (accepted content types, encoding preferences, …). Open-ended bag."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="requirements" upperBound="-1"
        eType="#//Requirement" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Requirements every returned implementation must satisfy (all of them, AND). Empty = no constraint beyond supportedFlavors and the LDAP filter of the lookup. Several requirements in the same namespace are allowed and all apply."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="PublishHook" abstract="true" interface="true">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Callback for provider-side intervention. Consulted by the framework before a publishImplementation or withdrawImplementation succeeds. Hook can veto by returning a Diagnostic with severity ERROR or CANCEL."/>
    </eAnnotations>
    <eOperations name="onPublish" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Called before the broker accepts a new ServiceImplementation for publication. Return OK to proceed. Return ERROR/CANCEL to abort; the broker propagates the returned Diagnostic to the caller of publishImplementation."/>
      </eAnnotations>
      <eParameters name="provider" eType="#//ServiceProvider"/>
      <eParameters name="implementation" eType="#//ServiceImplementation"/>
    </eOperations>
    <eOperations name="onWithdraw" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Called before the broker withdraws an existing ServiceImplementation. Same semantics as onPublish."/>
      </eAnnotations>
      <eParameters name="provider" eType="#//ServiceProvider"/>
      <eParameters name="implementation" eType="#//ServiceImplementation"/>
    </eOperations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="DiscoveryHook" abstract="true" interface="true">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Callback for consumer-side intervention. Consulted by the framework when a consumer looks up services or subscribes to events. Hook can veto, log, or shape the result set."/>
    </eAnnotations>
    <eOperations name="onLookup" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Called before the registry runs a lookup. Return OK to proceed; ERROR/CANCEL to deny the lookup entirely (caller receives the diagnostic instead of references)."/>
      </eAnnotations>
      <eParameters name="interfaceName" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString"/>
      <eParameters name="filter" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString"/>
      <eParameters name="capability" eType="#//ConsumerCapability"/>
    </eOperations>
    <eOperations name="filterReferences" upperBound="-1" eType="#//ServiceReference">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Called after the registry has assembled a candidate result list but before returning it to the consumer. Returns the (potentially) pruned list. Returning an empty list = no matches visible to this consumer."/>
      </eAnnotations>
      <eParameters name="capability" eType="#//ConsumerCapability"/>
      <eParameters name="references" upperBound="-1" eType="#//ServiceReference"/>
    </eOperations>
    <eOperations name="onSubscribe" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Called before addServiceListener installs a listener. Can deny subscription based on listener.filter, consumer identity, or context."/>
      </eAnnotations>
      <eParameters name="listener" eType="#//ServiceListener"/>
    </eOperations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="DistributionHook" abstract="true" interface="true">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Callback for traffic between LocalServiceRegistry and RemoteServiceRegistry. Lets an integrator intervene at the federation boundary — e.g. mask sensitive properties before they cross into the broker, or drop inbound events that target unauthorized tenants."/>
    </eAnnotations>
    <eOperations name="onOutbound" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Called before the local registry forwards an event (REGISTERED / MODIFIED / UNREGISTERING) to the broker. Return OK to proceed; ERROR/CANCEL to suppress the outbound event."/>
      </eAnnotations>
      <eParameters name="event" eType="#//ServiceEvent"/>
    </eOperations>
    <eOperations name="onInbound" eType="#//Diagnostic">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Called when the local registry receives an event from the broker (over the SSE stream or initial snapshot). Return OK to deliver to local listeners; ERROR/CANCEL to drop the event silently for this local."/>
      </eAnnotations>
      <eParameters name="event" eType="#//ServiceEvent"/>
    </eOperations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EEnum" name="ApiType">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Which OSGi API annotation a generated Java interface carries. PROVIDER = @ProviderType, the default for a service contract that providers implement; CONSUMER = @ConsumerType for a callback contract that consumers implement; NONE = no annotation."/>
    </eAnnotations>
    <eLiterals name="PROVIDER"/>
    <eLiterals name="CONSUMER" value="1"/>
    <eLiterals name="NONE" value="2"/>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="LanguageBinding" abstract="true" eSuperTypes="#//NamedElement">
    <eAnnotations source="http://www.eclipse.org/emf/2002/Ecore">
      <details key="constraints" value="uniqueTypeMappings uniquePackageMappings"/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="How the contracts of a catalog are rendered in one programming language. A binding is build-time configuration, NOT part of a contract: it REFERENCES the ServiceInterfaces it renders instead of being contained in them, it lives in its own document in the generating project, and it never travels on the wire. That keeps the catalog language-neutral and keeps every binding out of the sd1 fingerprint — two providers of the same contract in different languages still see the same contract. The binding classes live in this metamodel so a toolchain in any language needs nothing but services.ecore."/>
    </eAnnotations>
    <eAnnotations source="http://www.eclipse.org/fennec/m2x/ocl/1.0">
      <details key="uniqueTypeMappings" value="typeMappings->isUnique(neutralType)"/>
      <details key="uniquePackageMappings" value="packageMappings->isUnique(nsURI)"/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="serviceInterfaces" lowerBound="1"
        upperBound="-1" eType="#//ServiceInterface">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The contracts this binding renders. Non-containment: the ServiceInterfaces are owned by the catalog, the binding only points at them — typically as a cross-document href into the published contract document."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="targetPackage" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Where the generated code lives, in the naming of the target language: a package for Java ('org.acme.payment'), a module path for TypeScript ('@acme/payment'), a module for Python ('acme.payment'). The output DIRECTORY is not part of this — that is the build's business (bnd's 'output' attribute); the generator derives the path inside it from this name."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="fileHeader" unique="false" upperBound="-1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Header text placed at the top of every generated file, one entry per line and WITHOUT comment markers — the generator wraps the lines in the comment syntax of its own language, so the same header serves Java, TypeScript and Python. Empty = no header. One entry per line on purpose: a header does not end up as escaped newlines inside one attribute, and a template can prefix and indent each line the way its language wants."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="typeMappings" upperBound="-1"
        eType="#//TypeMapping" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Overrides for Parameter.type, the language-neutral type name, and the names of declared errors (ServiceException.type). A generator knows the standard set ('string', 'int', 'double', …) on its own; only what it cannot know is stated here, e.g. 'money.Money' to 'com.acme.money.Money'. An entry is asked BEFORE the standard set, for a parameter and a return value alike, so it may also say that a standard name is something else in this binding. It decides how a slot is written in the generated code and nothing about how its value travels."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="packageMappings" upperBound="-1"
        eType="#//PackageMapping" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Where the generated types of a referenced metamodel live in this language. Resolves Parameter.eType: the contract names an EClass by nsURI, and only the target language's own code generator knows the package it ended up in — for Java that is the genmodel's basePackage, which the .ecore does not carry."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="TypeMapping">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="One language-neutral type name and what it is called in the target language — a Parameter.type, or the symbolic ServiceException.type. Positional under its binding, so it does NOT mix in NamedElement. Without a mapping a generator falls back to the last segment of the symbolic name, in the binding's targetPackage, and generates nothing: a contract names types symbolically, and only the binding knows what they are called in a language."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="neutralType" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The value of Parameter.type this entry matches."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="target" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The type name emitted for it, qualified as the target language needs it. Java: the fully qualified class name ('java.time.Instant'); the generator imports it and writes the simple name. TypeScript: the type name, with the module in front where it has to be imported ('@acme/money#Money'); a name without a module ('Date') is written as it stands."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="generated" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean" defaultValueLiteral="false">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Whether the target type is written by the generator or already exists. False (the default) means the type is there — a hand-written class, or one another generator owns, such as the EMF class behind an eType; the generated code only refers to it. True means the contract owns it and the generator writes it, which is how a declared ServiceException becomes a class in the target language: name, version, doc and typed payload all come from the contract, so no hand-written copy can drift from it."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="PackageMapping">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="One metamodel and the package/module its generated types live in, in the target language. Positional under its binding."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="nsURI" lowerBound="1" eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Namespace URI of the EPackage, as Parameter.eType names it."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="target" lowerBound="1"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Package or module prefix for that metamodel's types; the classifier name is appended."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="JavaBinding" eSuperTypes="#//LanguageBinding">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Java rendering: targetPackage is the Java package, and the generated interface is named after the ServiceInterface."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="apiType" lowerBound="1"
        eType="#//ApiType" defaultValueLiteral="PROVIDER">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Which OSGi API annotation the generated interface carries."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="TypeScriptBinding" eSuperTypes="#//LanguageBinding">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="TypeScript rendering: targetPackage is the npm name of the generated package. It has no attributes of its own and needs none — targetPackage, fileHeader, typeMappings and packageMappings from LanguageBinding are all the TypeScript generator reads. The class exists so that a binding document says which language it is for."/>
    </eAnnotations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="PythonBinding" eSuperTypes="#//LanguageBinding">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Python rendering: targetPackage is the module. There is no Python generator yet; like TypeScriptBinding it says which language a binding document is for, and gains attributes only if that generator turns out to need some."/>
    </eAnnotations>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="Argument">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="One value of a call, and the parameter it fills. By reference and not by name: a name would be a convention the two ends could read differently, which is exactly what the parameter bindings stopped doing for the REST wire. The contract has to be resolvable for this to be readable - the message says which one through its envelope."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="parameter" lowerBound="1"
        eType="#//Parameter">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The parameter this value is for."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="value" eType="#//Property"
        containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The value itself, in the Property that fits its type. Absent means the argument was not given - which is only allowed where the parameter is optional."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceInvocation">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="A call, as a message. What the REST flavor spreads over path, query, header and body has to have one form where a transport carries nothing but messages - MQTT, AMQP - and this is it. It says which operation and the values, and nothing about how it travels: correlation and reply address belong to the envelope, not here."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="operation" lowerBound="1"
        eType="#//ServiceOperation">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The operation being called. A reference rather than a name and a signature: a contract cannot have two operations of one name, so nothing else is needed to tell them apart."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="arguments" upperBound="-1"
        eType="#//Argument" containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The values, one per parameter that is given. Order does not matter - each one names the parameter it fills."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
  <eClassifiers xsi:type="ecore:EClass" name="ServiceInvocationResult">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="What a call answered. Either a value or a failure, and an operation that returns nothing answers with neither. The failure is a Diagnostic because that is how this registry reports failures everywhere - a transport turns it into a status where it has one."/>
    </eAnnotations>
    <eStructuralFeatures xsi:type="ecore:EReference" name="value" eType="#//Property"
        containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="The result, in the Property that fits the operation's return type. Absent for an operation that returns nothing, and for a failure."/>
      </eAnnotations>
    </eStructuralFeatures>
    <eStructuralFeatures xsi:type="ecore:EReference" name="diagnostic" eType="#//Diagnostic"
        containment="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Why the call did not produce a value. Absent on success. Its code is what a declared error of the contract is recognised by."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
</ecore:EPackage>
`, W = "http://eclipse.org/fennec/services/1.0", lt = new _e();
function pe(t, e, n) {
  const a = lt.createResource(Ue.createURI(e));
  return t.getResources().add(a), a.loadFromString(n), a;
}
let q;
function be() {
  if (q) return q;
  const t = P.INSTANCE.getEPackage(W);
  if (t)
    return q = t, q;
  Ee();
  const n = pe(new ie(), "services.ecore", it).getContents().get(0);
  if (n.getNsURI() !== W)
    throw new Error(`services.ecore declares ${n.getNsURI()}, expected ${W}`);
  return P.INSTANCE.set(W, n), q = n, n;
}
function d(t, e) {
  if (!t) return;
  const n = t.eClass().getEStructuralFeature(e);
  return n ? t.eGet(n) : void 0;
}
function B(t) {
  return t ? Array.isArray(t) ? t : typeof t.toArray == "function" ? t.toArray() : Array.from(t) : [];
}
function F(t, e) {
  return B(d(t, e));
}
function te(t) {
  return t == null ? "" : typeof t == "object" ? t.getName?.() ?? t.getLiteral?.() ?? String(t) : String(t);
}
function ne(t) {
  return t?.eClass().getName() ?? "";
}
const ae = "/catalog/", ct = "services:registry";
function ut(t) {
  be();
  const n = pe(new ie(), ct, t).getContents().toArray(), a = n.find((i) => ne(i) === "RemoteServiceRegistry") ?? n.find((i) => i.eClass().getEStructuralFeature("catalog"));
  if (!a)
    throw new Error(`catalog holds no registry (roots: ${n.map(ne).join(", ") || "none"})`);
  const o = F(a, "providers"), r = F(a, "implementations"), s = r.length ? r : o.flatMap((i) => F(i, "implementations"));
  return { registry: a, contracts: F(a, "catalog"), providers: o, implementations: s };
}
function G(t) {
  return d(t, "implementationId") || d(t, "name") || "";
}
const pt = /* @__PURE__ */ new Set(["STREAM", "BROADCAST"]), dt = /Int|Long|Short|Double|Float|Byte|Decimal|Number/, mt = /Boolean/;
function ht(t) {
  return mt.test(t) ? "boolean" : dt.test(t) ? "number" : "string";
}
function yt(t) {
  const e = d(d(t, "eType"), "name") ?? d(t, "type") ?? "EString";
  return {
    name: d(t, "name") ?? "",
    type: e,
    kind: ht(e),
    optional: d(t, "optional") === !0,
    description: d(t, "description") ?? void 0
  };
}
function ft(t) {
  return t.map((e, n) => ({ parameter: e, position: n, index: Number(d(e, "index") ?? 0) })).sort((e, n) => e.index - n.index || e.position - n.position).map(({ parameter: e }) => e);
}
function wt(t, e) {
  const n = typeof e == "string" ? e.trim() : "";
  if (!n || !t) return t;
  const a = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").replace(/\/+$/, "");
  return `${n.replace(/\/+$/, "")}/${a}`;
}
function Te(t) {
  return $(t, "");
}
function $(t, e) {
  const n = /* @__PURE__ */ new Set();
  return F(t, "flavors").flatMap((a) => {
    if (ne(a) !== "RestFlavor") return [];
    const o = `${wt(d(a, "host") ?? "", e)}${d(a, "basePath") ?? ""}`;
    return F(a, "operationFlavors").map((r) => {
      const s = d(r, "operation"), i = d(s, "name") ?? d(r, "name") ?? "";
      let l = d(r, "name") ?? i;
      for (let u = 2; n.has(l); u++) l = `${d(r, "name") ?? i}#${u}`;
      n.add(l);
      const w = l.includes(".") ? l.slice(0, l.lastIndexOf(".")) : "";
      return {
        key: l,
        group: w,
        operation: i,
        description: d(s, "description") ?? void 0,
        method: te(d(r, "method")) || "POST",
        url: o + (d(r, "path") ?? ""),
        inputs: ft(F(s, "parameters")).map(yt),
        streams: pt.has(te(d(d(s, "returnValue"), "delivery")))
      };
    });
  });
}
function gt(t, e) {
  if (!(e == null || e === "")) {
    if (t.kind === "number") {
      const n = typeof e == "number" ? e : Number(e);
      return Number.isNaN(n) ? void 0 : n;
    }
    return t.kind === "boolean" ? typeof e == "string" ? e === "true" || e === "1" || e === "on" : !!e : e;
  }
}
function vt(t, e) {
  const n = {};
  for (const r of t.inputs) {
    const s = gt(r, e[r.name]);
    s !== void 0 && (n[r.name] = s);
  }
  let a = t.url.replace(/\{([^}]+)\}/g, (r, s) => {
    const i = n[s];
    return delete n[s], encodeURIComponent(i === void 0 ? "" : String(i));
  });
  const o = t.method.toUpperCase();
  if (o === "GET" || o === "DELETE") {
    const r = Object.entries(n).map(([s, i]) => `${encodeURIComponent(s)}=${encodeURIComponent(String(i))}`);
    return r.length && (a += (a.includes("?") ? "&" : "?") + r.join("&")), { url: a, init: { method: o } };
  }
  return { url: a, init: { method: o, headers: { "content-type": "application/json" }, body: JSON.stringify(n) } };
}
async function ke(t, e, n = (...a) => fetch(...a)) {
  const { url: a, init: o } = vt(t, e), r = `${o.method} ${a}`;
  try {
    const s = await n(a, o), i = await s.text();
    let l = i;
    try {
      l = JSON.stringify(JSON.parse(i), null, 1);
    } catch {
    }
    return { call: r, status: `${s.status} ${s.statusText}`.trim(), ok: s.ok, body: l };
  } catch (s) {
    return { call: r, status: "", ok: !1, body: s.message };
  }
}
function z(t) {
  return t.replace(/[^A-Za-z0-9_]/g, "_");
}
function ma(t) {
  return Ce(t, "");
}
function Ce(t, e) {
  return $(t, e).filter(
    (n) => n.method.toUpperCase() === "GET" && !n.streams && n.inputs.every((a) => a.optional) && !/\{[^}]+\}/.test(n.url)
  );
}
function Et(t) {
  const e = (t ?? "").split(",").map((n) => n.trim()).filter(Boolean).map((n) => new RegExp(`^${n.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`));
  return (n) => e.some((a) => a.test(n));
}
const At = (t) => !!t && typeof t == "object" && !Array.isArray(t);
async function St(t, e, n) {
  const a = typeof AbortSignal < "u" && "timeout" in AbortSignal ? AbortSignal.timeout(n) : void 0, o = await e(t, { method: "GET", headers: { Accept: "application/json" }, signal: a });
  if (!o.ok) throw new Error(`GET ${t}: HTTP ${o.status}`);
  const r = await o.text();
  try {
    return JSON.parse(r);
  } catch {
    return r;
  }
}
async function bt(t, e, n = (...r) => fetch(...r), a = 8e3, o) {
  const r = Et(e), s = {}, i = {}, l = /* @__PURE__ */ new Set(), w = t.implementations.flatMap((u) => {
    const f = G(u);
    if (!r(f)) return [];
    const h = [...new Set(Ce(u, o).map((b) => b.url))];
    if (!h.length) return [];
    let E = z(f);
    for (let b = 2; l.has(E); b++) E = `${z(f)}_${b}`;
    return l.add(E), [
      (async () => {
        const b = await Promise.allSettled(h.map((A) => St(A, n, a))), C = b.flatMap((A) => A.status === "fulfilled" ? [A.value] : []), v = b.flatMap((A) => A.status === "rejected" ? [A.reason?.message ?? String(A.reason)] : []);
        return {
          key: E,
          problem: v.length ? v.join("; ") : void 0,
          value: C.length ? C.every(At) ? Object.assign({}, ...C) : C[0] : void 0
        };
      })()
    ];
  });
  for (const { key: u, problem: f, value: h } of await Promise.all(w))
    f && (i[u] = f), h !== void 0 && (s[u] = h);
  return { values: s, problems: i };
}
class ye extends He {
  constructor(e, n, a = (...o) => fetch(...o)) {
    super(), this.connections = e, this.fetcher = a, this.hub = n;
  }
  connection = "";
  catalogPath = ae;
  /** The last catalog read, if one was. */
  catalog;
  /** Why the last read failed, if it did. */
  problem;
  /** A store built for a settings preview: not offered to rules. */
  temporary = !1;
  /** The implementations read with the catalog (ids, comma-separated, * for any characters). */
  readImplementations = "";
  /** The relay every implementation call goes through (see catalog/operations.ts); empty calls directly. */
  callBase = "";
  /** What they answered at the last read. */
  readings = { values: {}, problems: {} };
  /** When the last read succeeded, ms since the epoch. */
  readAt = 0;
  reading;
  listeners = /* @__PURE__ */ new Set();
  hub;
  init(e) {
    const n = this.uid;
    super.init(e), this.connection = e.connection ?? "", this.catalogPath = e.catalogPath || ae, this.pollingInterval = e.pollingInterval ?? 3e4, this.readImplementations = e.readImplementations ?? "", this.callBase = e.callBase ?? "", this.temporary = e._isTemporaryPreview === !0, this.stopPolling(), this.pollingEnabled && this.startPolling(this.pollingInterval), this.temporary || (n && n !== this.uid && this.hub?.detach(this), this.hub?.attach(this), this.loadCatalog().catch(() => {
    }));
  }
  /** Calls the listener after every read, with the catalog or undefined after a failure. */
  onCatalog(e) {
    return this.listeners.add(e), () => this.listeners.delete(e);
  }
  /** Reads the catalog again. Concurrent callers share one request. */
  loadCatalog() {
    return this.reading ? this.reading : (this.reading = this.read().finally(() => {
      this.reading = void 0;
    }), this.reading);
  }
  async read() {
    try {
      const e = this.connections.getConnection(this.connection);
      if (!e) throw new Error(`no connection "${this.connection}"`);
      const n = await e.fetch({ url: this.catalogPath }, { headers: { Accept: "application/xml" } });
      if (!n.ok) throw new Error(`${this.catalogPath}: HTTP ${n.status}`);
      const a = ut(await n.text());
      return this.readings = this.readImplementations.trim() ? await bt(a, this.readImplementations, this.fetcher, void 0, this.callBase) : { values: {}, problems: {} }, this.catalog = a, this.readAt = Date.now(), this.problem = void 0, this.announce(), a;
    } catch (e) {
      throw this.problem = e.message, this.announce(), e;
    }
  }
  announce() {
    for (const e of this.listeners) e(this.catalog);
    this.temporary || this.hub?.changed(this);
  }
  getOriginalData() {
    return this.loadCatalog();
  }
  /**
   * The catalog and the readings as plain values for widgets: 'object' or
   * 'string' (JSON). Names and descriptions as the contracts state them.
   * Every widget asks once a read is announced; a read that recent is
   * answered, not repeated.
   */
  async getData(e) {
    let n;
    try {
      n = this.catalog && Date.now() - this.readAt < Tt ? this.catalog : await this.loadCatalog();
    } catch {
      return null;
    }
    const a = kt(n, this.readings);
    return e === "DataTable" ? Ct(a) : e === "string" ? JSON.stringify(a) : a;
  }
  callEvent(e, n) {
    console.warn(`Event "${e}" is not available for a DDSR source`, n);
  }
  destroy() {
    this.stopPolling(), this.listeners.clear(), this.temporary || this.hub?.detach(this);
  }
  static validateConfiguration(e) {
    return !!e?.connection;
  }
}
const Tt = 1e3, Z = (t) => t.map((e) => d(e, "name"));
function kt(t, e = { values: {}, problems: {} }) {
  return {
    name: d(t.registry, "name") ?? "",
    contracts: t.contracts.map((n) => ({
      name: d(n, "name") ?? "",
      version: d(n, "version") ?? "",
      description: d(n, "description") ?? "",
      operations: Z(F(n, "operations"))
    })),
    providers: t.providers.map((n) => ({
      name: d(n, "name") ?? "",
      version: d(n, "version") ?? "",
      implementations: Z(F(n, "implementations"))
    })),
    implementations: t.implementations.map((n) => ({
      id: G(n),
      key: z(G(n)),
      name: d(n, "name") ?? "",
      description: d(n, "description") ?? "",
      contracts: Z(F(n, "serviceInterfaces")),
      operations: Te(n).map((a) => a.key),
      value: e.values[z(G(n))] ?? null
    })),
    values: e.values,
    problems: e.problems
  };
}
function Ct(t) {
  const e = ["index", "name", "description", "id", "contracts", "operations", "reading"], n = t.implementations.map((o, r) => ({
    index: r,
    name: o.name,
    description: o.description,
    id: o.id,
    contracts: o.contracts.join(", "),
    operations: o.operations.length,
    reading: t.problems[o.key] ?? (o.value === null ? "" : "ok")
  })), a = n.map((o) => e.map((r) => o[r]));
  return { items: n, headers: e, rows: a };
}
class Rt {
  stores = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  attach(e) {
    e.uid && (this.stores.set(e.uid, e), this.emit());
  }
  detach(e) {
    for (const [n, a] of this.stores)
      a === e && this.stores.delete(n);
    this.emit();
  }
  changed(e) {
    e.uid && this.stores.get(e.uid) === e && this.emit();
  }
  get(e) {
    return this.stores.get(e);
  }
  list() {
    return [...this.stores.values()];
  }
  onChange(e) {
    return this.listeners.add(e), () => this.listeners.delete(e);
  }
  emit() {
    for (const e of [...this.listeners]) e();
  }
}
const Ft = "datasource";
function Re(t, e) {
  return `${G(t)}/${e.key}`;
}
function It(t, e) {
  const n = d(t, "name") ?? G(t), a = d(t, "description");
  return `${e.key} — ${n}${a ? ` (${a})` : ""}`;
}
const Fe = "call", xt = {
  name: Fe,
  label: "call — an operation of an implementation, by its contract name (toggle falls back to on / off by the current state)",
  parameters: [
    { name: "implementationId", type: "string", optional: !1 },
    { name: "operation", type: "string", optional: !1 },
    { name: "current", type: "boolean", optional: !0 }
  ]
};
function Ot(t) {
  return typeof t == "string" ? ["true", "on", "1", "yes"].includes(t.trim().toLowerCase()) : t === !0 || t === 1;
}
function Mt(t, e, n, a) {
  const o = $(t, a).filter((i) => i.method.toUpperCase() !== "GET"), r = (i) => o.find((l) => l.operation === i), s = r(e);
  if (s) return s;
  if (e === "toggle" && n !== void 0 && n !== null && n !== "")
    return r(Ot(n) ? "off" : "on");
}
function Dt(t) {
  if (!t) return [];
  const e = t.implementations.length ? [xt] : [];
  return [...t.implementations.flatMap(
    (n) => Te(n).map((a) => ({
      name: Re(n, a),
      label: It(n, a),
      parameters: a.inputs.map((o) => ({ name: o.name, type: o.kind, optional: o.optional }))
    }))
  ), ...e];
}
function Pt(t, e, n) {
  for (const a of t.implementations)
    for (const o of $(a, n))
      if (Re(a, o) === e) return o;
}
function Nt(t, e = ke) {
  return {
    targets: () => t.list().map((n) => ({ id: n.uid, label: n.name || n.uid })),
    actions: (n) => Dt(t.get(n)?.catalog),
    async execute(n, a, o) {
      const r = t.get(n);
      if (!r) throw new Error(`no DDSR source ${n}`);
      const s = r.catalog ?? await r.loadCatalog();
      if (a === Fe) {
        const [u, f, h] = o, E = s.implementations.find((v) => G(v) === String(u ?? ""));
        if (!E) throw new Error(`DDSR source ${r.name || n} has no implementation ${String(u ?? "")}`);
        const b = Mt(E, String(f ?? ""), h, r.callBase);
        if (!b) throw new Error(`${String(u)} offers no operation ${String(f ?? "")}`);
        const C = await e(b, {});
        if (!C.ok)
          throw new Error(`${C.call}: ${C.status || "not reachable"}${C.body ? ` - ${C.body}` : ""}`);
        return;
      }
      const i = Pt(s, a, r.callBase);
      if (!i) throw new Error(`DDSR source ${r.name || n} offers no operation ${a}`);
      const l = {};
      i.inputs.forEach((u, f) => {
        l[u.name] = o[f];
      });
      const w = await e(i, l);
      if (!w.ok)
        throw new Error(`${w.call}: ${w.status || "not reachable"}${w.body ? ` - ${w.body}` : ""}`);
    },
    onChange: (n) => t.onChange(n)
  };
}
const Gt = { connection: "Verbindung", catalogPath: "Katalogpfad", pollingInterval: "Intervall (ms)", readImplementations: "Gelesene Implementierungen", callBase: "Aufruf-Basis" }, Lt = { connection: "Eine REST-Verbindung zur REST-Wurzel des Brokers, z. B. http://localhost:8887/ddsr/rest.", catalogPath: "Der Pfad unter der Verbindung, der den Katalog liefert.", readImplementations: "Implementierungs-IDs, durch Komma getrennt, * für beliebige Zeichen, z. B. zigbee:*. Ihre Lesewerte stehen unter values.<key>.", callBase: "Ein Relay für jeden Aufruf einer Implementierung, z. B. /runtime/: der Aufruf geht dann an /runtime/<host:port>/<pfad>. Leer ruft die Hosts des Katalogs direkt." }, Bt = { connection: "Verbindung", catalogPath: "Katalogpfad", polling: "Regelmäßig neu laden", intervalMs: "Intervall (ms)", readImplementations: "Gelesene Implementierungen", callBase: "Aufruf-Basis" }, _t = { contracts: "{{count}} Verträge", implementations: "{{count}} Implementierungen", providers: "{{count}} Provider", loadedAt: "Stand {{time}}", reload: "Neu laden", loading: "Katalog wird gelesen …", failed: "Der Katalog ließ sich nicht lesen: {{problem}}", noConnection: "Wähle die REST-Verbindung zum Broker." }, Ut = { catalog: "Katalog", contracts: "Verträge", contract: "Vertrag", general: "Allgemein", operations: "Operationen", parameters: "Parameter", parameter: "Parameter", implementations: "Implementierungen", implementation: "Implementierung", operate: "Bedienen", transports: "Transporte", flavors: "Flavors", flavor: "Flavor", properties: "Properties", property: "Property", providers: "Provider", provider: "Provider" }, Vt = { empty: "keine Einträge", noTarget: "{{title}}: keine Zielklasse" }, qt = { choose: "Zeile wählen" }, Ht = { none: "Keine REST-Operationen angemeldet.", unreachable: "nicht erreichbar", streams: "antwortet mit einem Stream, wird hier nicht aufgerufen" }, $t = {
  Fields: Gt,
  Hints: Lt,
  Settings: Bt,
  Summary: _t,
  UIModel: Ut,
  Table: Vt,
  MasterDetail: qt,
  Operate: Ht
}, jt = { connection: "Connection", catalogPath: "Catalog path", pollingInterval: "Interval (ms)", readImplementations: "Read implementations", callBase: "Call base" }, Wt = { connection: "A REST connection to the broker's REST root, e.g. http://localhost:8887/ddsr/rest.", catalogPath: "The path below the connection that answers the catalog.", readImplementations: "Implementation ids, comma-separated, * for any characters, e.g. zigbee:*. Their readings appear under values.<key>.", callBase: "A relay for every call to an implementation, e.g. /runtime/: the call then goes to /runtime/<host:port>/<path>. Empty calls the catalog's hosts directly." }, Qt = { connection: "Connection", catalogPath: "Catalog path", polling: "Reload regularly", intervalMs: "Interval (ms)", readImplementations: "Read implementations", callBase: "Call base" }, Kt = { contracts: "{{count}} contracts", implementations: "{{count}} implementations", providers: "{{count}} providers", loadedAt: "as of {{time}}", reload: "Reload", loading: "Reading the catalog …", failed: "The catalog could not be read: {{problem}}", noConnection: "Choose the REST connection to the broker." }, zt = { catalog: "Catalog", contracts: "Contracts", contract: "Contract", general: "General", operations: "Operations", parameters: "Parameters", parameter: "Parameter", implementations: "Implementations", implementation: "Implementation", operate: "Operate", transports: "Transports", flavors: "Flavors", flavor: "Flavor", properties: "Properties", property: "Property", providers: "Providers", provider: "Provider" }, Jt = { empty: "no entries", noTarget: "{{title}}: no target class" }, Yt = { choose: "Choose a row" }, Xt = { none: "No REST operations registered.", unreachable: "not reachable", streams: "answers with a stream, not called here" }, Ie = {
  Fields: jt,
  Hints: Wt,
  Settings: Qt,
  Summary: Kt,
  UIModel: zt,
  Table: Jt,
  MasterDetail: Yt,
  Operate: Xt
};
var Zt = Object.getOwnPropertyDescriptor, en = (t, e, n, a) => {
  for (var o = a > 1 ? void 0 : a ? Zt(e, n) : e, r = t.length - 1, s; r >= 0; r--)
    (s = t[r]) && (o = s(o) || o);
  return o;
};
const O = "datasourceDdsr";
let fe = class {
  namespace = O;
  resources = {
    de: $t,
    en: Ie
  };
};
fe = en([
  Ye({
    service: ["Translations"],
    properties: { "i18n.namespace": O }
  })
], fe);
const tn = /* @__PURE__ */ x({
  __name: "Settings",
  props: {
    config: {},
    connections: {},
    dataSources: {}
  },
  setup(t) {
    const e = t, { t: n } = _(O), a = T(() => [
      ...e.connections.filter((s) => s.type === "rest"),
      ...e.connections.filter((s) => s.type !== "rest")
    ]), o = T({
      get: () => e.config.catalogPath ?? ae,
      set: (s) => {
        e.config.catalogPath = s;
      }
    }), r = T({
      get: () => String(e.config.pollingInterval ?? 3e4),
      set: (s) => {
        const i = parseInt(s, 10);
        !Number.isNaN(i) && i > 0 && (e.config.pollingInterval = i);
      }
    });
    return (s, i) => (p(), m(I, null, [
      M(c(Ke), {
        modelValue: t.config.connection,
        "onUpdate:modelValue": i[0] || (i[0] = (l) => t.config.connection = l),
        label: c(n)("Settings.connection"),
        options: a.value,
        "label-key": "name",
        "value-key": "uid",
        "data-test": "connection"
      }, null, 8, ["modelValue", "label", "options"]),
      M(c(j), {
        modelValue: o.value,
        "onUpdate:modelValue": i[1] || (i[1] = (l) => o.value = l),
        label: c(n)("Settings.catalogPath"),
        "data-test": "catalog-path"
      }, null, 8, ["modelValue", "label"]),
      M(c(j), {
        modelValue: t.config.readImplementations,
        "onUpdate:modelValue": i[2] || (i[2] = (l) => t.config.readImplementations = l),
        label: c(n)("Settings.readImplementations"),
        placeholder: c(n)("Hints.readImplementations"),
        "data-test": "read-implementations"
      }, null, 8, ["modelValue", "label", "placeholder"]),
      M(c(j), {
        modelValue: t.config.callBase,
        "onUpdate:modelValue": i[3] || (i[3] = (l) => t.config.callBase = l),
        label: c(n)("Settings.callBase"),
        placeholder: c(n)("Hints.callBase"),
        "data-test": "call-base"
      }, null, 8, ["modelValue", "label", "placeholder"]),
      M(c(ze), {
        class: "m-2",
        modelValue: t.config.pollingEnabled,
        "onUpdate:modelValue": i[4] || (i[4] = (l) => t.config.pollingEnabled = l),
        label: c(n)("Settings.polling")
      }, null, 8, ["modelValue", "label"]),
      t.config.pollingEnabled ? (p(), H(c(j), {
        key: 0,
        modelValue: r.value,
        "onUpdate:modelValue": i[5] || (i[5] = (l) => r.value = l),
        label: c(n)("Settings.intervalMs")
      }, null, 8, ["modelValue", "label"])) : R("", !0)
    ], 64));
  }
}), nn = { class: "ddsr-summary" }, an = { "data-test": "registry-name" }, on = { "data-test": "counts" }, rn = {
  key: 0,
  class: "ddsr-summary__dim"
}, sn = {
  key: 1,
  class: "ddsr-summary__dim",
  "data-test": "no-connection"
}, ln = {
  key: 2,
  class: "ddsr-summary__dim",
  role: "status"
}, cn = ["disabled"], un = {
  key: 4,
  class: "ddsr-summary__problem",
  role: "alert",
  "data-test": "problem"
}, pn = /* @__PURE__ */ x({
  __name: "CatalogSummary",
  props: {
    catalog: {},
    loading: { type: Boolean },
    problem: {},
    loadedAt: {},
    hasStore: { type: Boolean }
  },
  emits: ["reload"],
  setup(t, { emit: e }) {
    const n = t, a = e, { t: o, language: r } = _(O), s = T(() => n.loadedAt?.toLocaleTimeString(r.value || void 0) ?? "");
    return (i, l) => (p(), m("div", nn, [
      t.catalog ? (p(), m(I, { key: 0 }, [
        k("strong", an, g(c(d)(t.catalog.registry, "name")), 1),
        k("span", on, g(c(o)("Summary.contracts", { count: t.catalog.contracts.length })) + " · " + g(c(o)("Summary.implementations", { count: t.catalog.implementations.length })) + " · " + g(c(o)("Summary.providers", { count: t.catalog.providers.length })), 1),
        s.value ? (p(), m("span", rn, g(c(o)("Summary.loadedAt", { time: s.value })), 1)) : R("", !0)
      ], 64)) : t.hasStore ? t.loading ? (p(), m("span", ln, g(c(o)("Summary.loading")), 1)) : R("", !0) : (p(), m("span", sn, g(c(o)("Summary.noConnection")), 1)),
      t.hasStore ? (p(), m("button", {
        key: 3,
        type: "button",
        class: "ddsr-summary__reload",
        disabled: t.loading,
        "data-test": "reload",
        onClick: l[0] || (l[0] = (w) => a("reload"))
      }, g(c(o)("Summary.reload")), 9, cn)) : R("", !0),
      t.problem ? (p(), m("p", un, g(c(o)("Summary.failed", { problem: t.problem })), 1)) : R("", !0)
    ]));
  }
}), L = (t, e) => {
  const n = t.__vccOpts || t;
  for (const [a, o] of e)
    n[a] = o;
  return n;
}, dn = /* @__PURE__ */ L(pn, [["__scopeId", "data-v-f647545f"]]);
function mn(t) {
  const e = ee(null), n = ee(), a = D(), o = D(!1), r = D(), { update: s } = Je(t.value.type, t, e);
  K(() => t.value?.config, () => s(), { deep: !0 });
  let i = 0;
  async function l() {
    const w = e.value;
    if (!w) return;
    const u = ++i;
    o.value = !0;
    try {
      const f = await w.loadCatalog();
      if (u !== i) return;
      n.value = f, a.value = void 0, r.value = /* @__PURE__ */ new Date();
    } catch (f) {
      if (u !== i) return;
      a.value = f.message;
    } finally {
      u === i && (o.value = !1);
    }
  }
  return K(e, (w) => {
    n.value = void 0, a.value = void 0, w && l();
  }), { store: e, catalog: n, problem: a, loading: o, loadedAt: r, reload: l };
}
const de = Symbol("ddsr-preview-context"), xe = Symbol("ddsr-call-base"), hn = `<?xml version="1.0" encoding="UTF-8"?>
<!-- UIModel extension for the DDSR UI, in the style of uimodel-vega / uimodel-maps:
     its own EPackage, the core UIModel stays untouched. -->
<ecore:EPackage xmlns:xmi="http://www.omg.org/XMI" xmi:version="2.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:ecore="http://www.eclipse.org/emf/2002/Ecore"
    name="ddsrui" nsURI="urn:ddsr-ui:1.0" nsPrefix="ddsrui">
  <eClassifiers xsi:type="ecore:EClass" name="OperationPanel">
    <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
      <details key="documentation" value="Invokes the operations of a ServiceImplementation through its flavors. One control per operation flavor; inputs are derived from the ServiceOperation's parameters (eType / type)."/>
    </eAnnotations>
    <eSuperTypes href="http://uimodel/1.0#//Component"/>
    <eStructuralFeatures xsi:type="ecore:EAttribute" name="showResponses"
        eType="ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean" defaultValueLiteral="true">
      <eAnnotations source="http://www.eclipse.org/emf/2002/GenModel">
        <details key="documentation" value="Show the response body of the last call."/>
      </eAnnotations>
    </eStructuralFeatures>
  </eClassifiers>
</ecore:EPackage>
`, yn = `<?xml version="1.0" encoding="UTF-8"?>
<!-- The DDSR preview as a UIModel, ported from ddsr-ui (public/ddsr.uimodel.xmi).
     Component names are keys of the language pack (src/i18n, UIModel.<name>), not texts.
     The root model is the broker's RemoteServiceRegistry (GET /catalog).
     Tables name their row class (targetClasses); the renderer takes the rows from the
     input object's many-valued feature of that type (catalog, implementations, providers, ...). Detail forms use AllFeatures, so
     every single-valued attribute of the selected object is shown, whatever its class
     (RestFlavor shows host/basePath, MessagingFlavor its channels). Everything is read-only. -->
<uimodel:UIModel
    xmlns:xmi="http://www.omg.org/XMI"
    xmi:version="2.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:uimodel="http://uimodel/1.0"
    xmlns:ddsrui="urn:ddsr-ui:1.0"
    name="DDSR">

  <templates xsi:type="uimodel:CheckboxWidget" xmi:id="t-checkbox" name="checkbox" readOnly="true"/>
  <templates xsi:type="uimodel:NumberWidget"   xmi:id="t-number"   name="number"   readOnly="true"/>
  <templates xsi:type="uimodel:DateWidget"     xmi:id="t-date"     name="date"     readOnly="true"/>
  <templates xsi:type="uimodel:SelectWidget"   xmi:id="t-select"   name="select"   readOnly="true"/>
  <templates xsi:type="uimodel:TextAreaWidget" xmi:id="t-text"     name="text"     readOnly="true"/>
  <templates xsi:type="uimodel:InputWidget"    xmi:id="t-input"    name="input"    readOnly="true"/>

  <components xsi:type="uimodel:TabView" name="ddsr">

    <tabs xsi:type="uimodel:MasterDetail" name="catalog">
      <master name="contracts">
        <targetClasses href="http://eclipse.org/fennec/services/1.0#//ServiceInterface"/>
      </master>
      <detail xsi:type="uimodel:TabView" name="contract">
        <tabs xsi:type="uimodel:FormView" name="general">
          <fields xsi:type="uimodel:AllFeatures" name="attribute" readOnly="true">
            <filter language="JS" body="self.eClass().getName() === 'EAttribute' &amp;&amp; !self.derived &amp;&amp; self.upperBound === 1"/>
            <cases><when language="JS" body="self.name === 'description' || self.name === 'deprecationReason'"/><widget href="#t-text"/></cases>
            <cases><when language="JS" body="['EBoolean','EBooleanObject'].includes(self.eType?.name)"/><widget href="#t-checkbox"/></cases>
            <cases><when language="JS" body="self.eType?.eClass().getName() === 'EEnum'"/><widget href="#t-select"/></cases>
            <cases><widget href="#t-input"/></cases>
          </fields>
        </tabs>
        <tabs xsi:type="uimodel:MasterDetail" name="operations">
          <master name="operations">
            <targetClasses href="http://eclipse.org/fennec/services/1.0#//ServiceOperation"/>
          </master>
          <detail xsi:type="uimodel:MasterDetail" name="parameters">
            <master name="parameters">
              <targetClasses href="http://eclipse.org/fennec/services/1.0#//Parameter"/>
            </master>
            <detail xsi:type="uimodel:FormView" name="parameter">
              <fields xsi:type="uimodel:AllFeatures" name="attribute" readOnly="true">
                <filter language="JS" body="self.eClass().getName() === 'EAttribute' &amp;&amp; !self.derived &amp;&amp; self.upperBound === 1"/>
                <cases><when language="JS" body="['EBoolean','EBooleanObject'].includes(self.eType?.name)"/><widget href="#t-checkbox"/></cases>
                <cases><when language="JS" body="['EInt','ELong','EShort'].includes(self.eType?.name)"/><widget href="#t-number"/></cases>
                <cases><widget href="#t-input"/></cases>
              </fields>
            </detail>
          </detail>
        </tabs>
      </detail>
    </tabs>

    <tabs xsi:type="uimodel:MasterDetail" name="implementations">
      <master name="implementations">
        <targetClasses href="http://eclipse.org/fennec/services/1.0#//ServiceImplementation"/>
      </master>
      <detail xsi:type="uimodel:TabView" name="implementation">
        <tabs xsi:type="ddsrui:OperationPanel" name="operate"/>
        <tabs xsi:type="uimodel:FormView" name="general">
          <fields xsi:type="uimodel:AllFeatures" name="attribute" readOnly="true">
            <filter language="JS" body="self.eClass().getName() === 'EAttribute' &amp;&amp; !self.derived &amp;&amp; self.upperBound === 1"/>
            <cases><when language="JS" body="self.name === 'description'"/><widget href="#t-text"/></cases>
            <cases><when language="JS" body="['EInt','ELong','EShort'].includes(self.eType?.name)"/><widget href="#t-number"/></cases>
            <cases><widget href="#t-input"/></cases>
          </fields>
        </tabs>
        <tabs xsi:type="uimodel:MasterDetail" name="transports">
          <master name="flavors">
            <targetClasses href="http://eclipse.org/fennec/services/1.0#//ServiceFlavor"/>
          </master>
          <detail xsi:type="uimodel:FormView" name="flavor">
            <fields xsi:type="uimodel:AllFeatures" name="attribute" readOnly="true">
              <filter language="JS" body="self.eClass().getName() === 'EAttribute' &amp;&amp; !self.derived &amp;&amp; self.upperBound === 1"/>
              <cases><when language="JS" body="['EBoolean','EBooleanObject'].includes(self.eType?.name)"/><widget href="#t-checkbox"/></cases>
              <cases><when language="JS" body="self.eType?.eClass().getName() === 'EEnum'"/><widget href="#t-select"/></cases>
              <cases><widget href="#t-input"/></cases>
            </fields>
          </detail>
        </tabs>
        <tabs xsi:type="uimodel:MasterDetail" name="properties">
          <master name="properties">
            <targetClasses href="http://eclipse.org/fennec/services/1.0#//Property"/>
          </master>
          <detail xsi:type="uimodel:FormView" name="property">
            <fields xsi:type="uimodel:AllFeatures" name="attribute" readOnly="true">
              <filter language="JS" body="self.eClass().getName() === 'EAttribute' &amp;&amp; !self.derived &amp;&amp; self.upperBound === 1"/>
              <cases><widget href="#t-input"/></cases>
            </fields>
          </detail>
        </tabs>
      </detail>
    </tabs>

    <tabs xsi:type="uimodel:MasterDetail" name="providers">
      <master name="providers">
        <targetClasses href="http://eclipse.org/fennec/services/1.0#//ServiceProvider"/>
      </master>
      <detail xsi:type="uimodel:TabView" name="provider">
        <tabs xsi:type="uimodel:FormView" name="general">
          <fields xsi:type="uimodel:AllFeatures" name="attribute" readOnly="true">
            <filter language="JS" body="self.eClass().getName() === 'EAttribute' &amp;&amp; !self.derived &amp;&amp; self.upperBound === 1"/>
            <cases><widget href="#t-input"/></cases>
          </fields>
        </tabs>
        <tabs xsi:type="uimodel:MasterDetail" name="implementations">
          <master name="implementations">
            <targetClasses href="http://eclipse.org/fennec/services/1.0#//ServiceImplementation"/>
          </master>
          <detail xsi:type="uimodel:FormView" name="implementation">
            <fields xsi:type="uimodel:AllFeatures" name="attribute" readOnly="true">
              <filter language="JS" body="self.eClass().getName() === 'EAttribute' &amp;&amp; !self.derived &amp;&amp; self.upperBound === 1"/>
              <cases><widget href="#t-input"/></cases>
            </fields>
          </detail>
        </tabs>
      </detail>
    </tabs>

  </components>
</uimodel:UIModel>
`, we = "urn:ddsr-ui:1.0", fn = "datasource-ddsr/ddsr.uimodel.xmi";
function wn() {
  Ee();
  const t = Ze.eINSTANCE;
  P.INSTANCE.getEPackage(t.getNsURI()) || (t.setEFactoryInstance(Ae.eINSTANCE), P.INSTANCE.set(t.getNsURI(), t));
}
function gn() {
  const t = P.INSTANCE.getEPackage(we);
  if (t) return t;
  const e = pe(new ie(), "ddsrui.ecore", hn).getContents().get(0);
  return P.INSTANCE.set(we, e), e;
}
let Q;
function vn() {
  if (Q) return Q;
  wn(), gn();
  const t = Xe(yn, be(), fn);
  if (!t) throw new Error("the DDSR UIModel could not be read");
  return Q = t, Q;
}
const Oe = Symbol("ddsr-selection"), En = { class: "ddsr-table" }, An = { key: 0 }, Sn = ["onClick"], bn = ["title"], Tn = { key: 0 }, kn = ["colspan"], Cn = {
  key: 1,
  class: "empty"
}, Rn = /* @__PURE__ */ x({
  __name: "ModelTable",
  props: {
    component: {},
    model: {}
  },
  setup(t) {
    const e = t, n = Y(Oe, null), { t: a } = _(O);
    et(() => e.model);
    const o = T(() => B(d(e.component, "targetClasses"))[0] ?? null), r = T(() => {
      const u = o.value;
      return !u || !e.model ? null : B(e.model.eClass().getEAllStructuralFeatures()).find((h) => {
        const E = h.getEType();
        return h.isMany() && (E === u || E?.isSuperTypeOf?.(u) || E !== null && B(u.getEAllSuperTypes()).includes(E));
      }) ?? null;
    }), s = T(() => {
      tt();
      const u = o.value, f = r.value;
      return f ? B(e.model.eGet(f)).filter((h) => !u || h.eClass() === u || u.isSuperTypeOf?.(h.eClass())) : [];
    }), i = T(() => {
      const u = o.value;
      return u ? B(u.getEAllAttributes()).filter((f, h, E) => !f.isMany() && E.indexOf(f) === h && f.getEType()?.getName() !== "EJavaObject").slice(0, 6) : [];
    });
    function l(u, f) {
      return te(d(u, f.getName()));
    }
    const w = T(() => d(e.component, "name") ?? "");
    return (u, f) => (p(), m("div", En, [
      i.value.length ? (p(), m("table", An, [
        k("thead", null, [
          k("tr", null, [
            (p(!0), m(I, null, N(i.value, (h) => (p(), m("th", {
              key: h.getName()
            }, g(h.getName()), 1))), 128))
          ])
        ]),
        k("tbody", null, [
          (p(!0), m(I, null, N(s.value, (h, E) => (p(), m("tr", {
            key: E,
            "data-test": "row",
            class: le({ selected: c(n)?.selected.value === h }),
            onClick: (b) => c(n)?.select(h)
          }, [
            (p(!0), m(I, null, N(i.value, (b) => (p(), m("td", {
              key: b.getName(),
              title: l(h, b)
            }, g(l(h, b)), 9, bn))), 128))
          ], 10, Sn))), 128)),
          s.value.length ? R("", !0) : (p(), m("tr", Tn, [
            k("td", {
              colspan: i.value.length,
              class: "empty"
            }, g(c(a)("Table.empty")), 9, kn)
          ]))
        ])
      ])) : (p(), m("div", Cn, g(c(a)("Table.noTarget", { title: w.value })), 1))
    ]));
  }
}), Fn = /* @__PURE__ */ L(Rn, [["__scopeId", "data-v-946b629d"]]), ge = /* @__PURE__ */ new WeakMap();
function In(t) {
  let e = ge.get(t);
  return e || (e = Ae.eINSTANCE.createUIModel(), e.name = t.name ?? "scope", e.components.add(Ve.copy(t)), ge.set(t, e)), e;
}
const Me = /* @__PURE__ */ x({
  __name: "ExpansionScope",
  props: {
    component: {},
    model: {}
  },
  setup(t) {
    const e = t, n = Y(de), a = T(() => In(e.component));
    return (o, r) => (p(), H(c(Se), {
      "ui-model": a.value,
      model: t.model,
      "composer-registry": c(n).registry,
      translate: c(n).translate
    }, null, 8, ["ui-model", "model", "composer-registry", "translate"]));
  }
}), xn = { class: "ddsr-master-detail" }, On = { class: "master" }, Mn = { class: "detail" }, Dn = {
  key: 1,
  class: "hint"
}, Pn = /* @__PURE__ */ x({
  __name: "SelectingMasterDetail",
  props: {
    component: {},
    model: {}
  },
  setup(t) {
    const e = t, { t: n } = _(O), a = ee(null), o = D(0);
    return ce(Oe, {
      selected: a,
      select: (r) => {
        a.value = r, o.value++;
      }
    }), K(() => e.model, () => {
      a.value = null;
    }), (r, s) => (p(), m("div", xn, [
      k("div", On, [
        M(c(nt), {
          component: c(d)(t.component, "master"),
          model: t.model
        }, null, 8, ["component", "model"])
      ]),
      k("div", Mn, [
        a.value ? (p(), H(Me, {
          key: o.value,
          component: c(d)(t.component, "detail"),
          model: a.value
        }, null, 8, ["component", "model"])) : (p(), m("div", Dn, g(c(n)("MasterDetail.choose")), 1))
      ])
    ]));
  }
}), Nn = /* @__PURE__ */ L(Pn, [["__scopeId", "data-v-d10f97aa"]]), Gn = { class: "ddsr-tabs" }, Ln = {
  class: "tab-bar",
  role: "tablist"
}, Bn = ["data-test", "aria-selected", "onClick"], _n = {
  class: "tab-panel",
  role: "tabpanel"
}, Un = /* @__PURE__ */ x({
  __name: "TabbedView",
  props: {
    component: {},
    model: {}
  },
  setup(t) {
    const e = t, n = Y(de), a = T(() => F(e.component, "tabs")), o = D(0), r = (i) => d(i, "name") ?? "", s = (i) => n.translate(r(i), { kind: "label" }) ?? r(i);
    return (i, l) => (p(), m("div", Gn, [
      k("div", Ln, [
        (p(!0), m(I, null, N(a.value, (w, u) => (p(), m("button", {
          key: r(w),
          type: "button",
          role: "tab",
          "data-test": `tab-${r(w)}`,
          "aria-selected": u === o.value,
          class: le({ active: u === o.value }),
          onClick: (f) => o.value = u
        }, g(s(w)), 11, Bn))), 128))
      ]),
      k("div", _n, [
        a.value[o.value] ? (p(), H(Me, {
          key: o.value,
          component: a.value[o.value],
          model: t.model
        }, null, 8, ["component", "model"])) : R("", !0)
      ])
    ]));
  }
}), Vn = /* @__PURE__ */ L(Un, [["__scopeId", "data-v-819bf8d9"]]), qn = { class: "ddsr-operate" }, Hn = {
  key: 0,
  class: "empty",
  "data-test": "no-operations"
}, $n = { key: 0 }, jn = ["disabled", "title", "data-test", "onClick"], Wn = ["data-test"], Qn = ["onUpdate:modelValue", "data-test"], Kn = ["onUpdate:modelValue", "type", "placeholder", "data-test"], zn = { class: "status" }, Jn = /* @__PURE__ */ x({
  __name: "OperationPanel",
  props: {
    component: {},
    model: {}
  },
  setup(t) {
    const e = t, { t: n } = _(O), a = T(() => d(e.component, "showResponses") !== !1), o = Y(xe, void 0), r = T(() => $(e.model, o?.value)), s = T(() => {
      const h = /* @__PURE__ */ new Map();
      for (const E of r.value) h.set(E.group, [...h.get(E.group) ?? [], E]);
      return [...h.entries()];
    }), i = $e({}), l = (h) => i[h.key] ??= {}, w = D(""), u = D(null);
    async function f(h) {
      w.value = h.key;
      try {
        u.value = await ke(h, l(h));
      } finally {
        w.value = "";
      }
    }
    return (h, E) => (p(), m("div", qn, [
      r.value.length ? R("", !0) : (p(), m("p", Hn, g(c(n)("Operate.none")), 1)),
      (p(!0), m(I, null, N(s.value, ([b, C]) => (p(), m("section", {
        key: b,
        class: "group"
      }, [
        b ? (p(), m("h3", $n, g(b), 1)) : R("", !0),
        (p(!0), m(I, null, N(C, (v) => (p(), m("div", {
          key: v.key,
          class: "call",
          "data-test": "call"
        }, [
          k("button", {
            type: "button",
            disabled: v.streams || w.value === v.key,
            title: `${v.method} ${v.url}`,
            "data-test": `call-${v.key}`,
            onClick: (A) => f(v)
          }, g(v.operation), 9, jn),
          v.streams ? (p(), m("span", {
            key: 0,
            class: "note",
            "data-test": `streams-${v.key}`
          }, g(c(n)("Operate.streams")), 9, Wn)) : R("", !0),
          (p(!0), m(I, null, N(v.inputs, (A) => (p(), m("label", {
            key: A.name,
            class: "input"
          }, [
            k("span", null, g(A.name), 1),
            A.kind === "boolean" ? he((p(), m("input", {
              key: 0,
              "onUpdate:modelValue": (X) => l(v)[A.name] = X,
              type: "checkbox",
              "data-test": `input-${v.key}-${A.name}`
            }, null, 8, Qn)), [
              [je, l(v)[A.name]]
            ]) : he((p(), m("input", {
              key: 1,
              "onUpdate:modelValue": (X) => l(v)[A.name] = X,
              type: A.kind === "number" ? "number" : "text",
              step: "any",
              placeholder: A.type,
              "data-test": `input-${v.key}-${A.name}`
            }, null, 8, Kn)), [
              [We, l(v)[A.name]]
            ])
          ]))), 128))
        ]))), 128))
      ]))), 128)),
      u.value && a.value ? (p(), m("div", {
        key: 1,
        class: le(["result", { failed: !u.value.ok }]),
        "data-test": "result"
      }, [
        k("div", zn, g(u.value.call) + " → " + g(u.value.status || c(n)("Operate.unreachable")), 1),
        k("pre", null, g(u.value.body), 1)
      ], 2)) : R("", !0)
    ]));
  }
}), Yn = /* @__PURE__ */ L(Jn, [["__scopeId", "data-v-fa50fed0"]]), Xn = { class: "ddsr-catalog" }, Zn = /* @__PURE__ */ x({
  __name: "CatalogView",
  props: {
    catalog: {}
  },
  setup(t) {
    const { t: e } = _(O), n = at({
      TabView: Vn,
      MasterDetail: Nn,
      TableViewRenderer: Fn,
      OperationPanel: Yn
    }), a = new Set(Object.keys(Ie.UIModel)), o = (s) => a.has(s) ? e(`UIModel.${s}`) : void 0;
    ce(de, { registry: n, translate: o });
    const r = T(() => vn());
    return (s, i) => (p(), m("div", Xn, [
      M(c(Se), {
        "ui-model": r.value,
        model: t.catalog.registry,
        "composer-registry": c(n),
        translate: o
      }, null, 8, ["ui-model", "model", "composer-registry"])
    ]));
  }
}), ea = /* @__PURE__ */ L(Zn, [["__scopeId", "data-v-eeaa42a3"]]), ta = { class: "ddsr-preview" }, na = /* @__PURE__ */ x({
  __name: "Preview",
  props: {
    dataSource: {}
  },
  setup(t) {
    const e = t, { store: n, catalog: a, problem: o, loading: r, loadedAt: s, reload: i } = mn(Qe(e, "dataSource"));
    ce(xe, T(() => n.value?.callBase ?? ""));
    const l = D(0);
    return K(a, () => l.value++), (w, u) => (p(), m("div", ta, [
      M(dn, {
        catalog: c(a),
        loading: c(r),
        problem: c(o),
        "loaded-at": c(s),
        "has-store": !!c(n),
        onReload: c(i)
      }, null, 8, ["catalog", "loading", "problem", "loaded-at", "has-store", "onReload"]),
      c(a) ? (p(), H(ea, {
        key: l.value,
        catalog: c(a)
      }, null, 8, ["catalog"])) : R("", !0)
    ]));
  }
}), aa = /* @__PURE__ */ L(na, [["__scopeId", "data-v-30183322"]]), De = "DDSR", oe = "DdsrStoreFactory", re = "DdsrSettings", se = "DdsrPreview", oa = "ConnectionRepository", Pe = "DatasourceRepository", ve = "EventActionsRegistry", Ne = new Rt();
let J, me = !1;
function ra(t) {
  const e = (a) => {
    !me || J || (J = a.registerActionProvider(Ft, Nt(Ne)));
  }, n = t.get(ve);
  n ? e(n) : t.whenAvailable?.(ve).then(e, () => {
  });
}
function ha({ services: t }) {
  me = !0, st();
  const e = t.getRequired(oa);
  t.register(oe, (n) => {
    if (!ye.validateConfiguration(n))
      throw new Error("Invalid DDSR configuration: a REST connection to the broker is required.");
    const a = new ye(e, Ne);
    return a.init(n), a;
  }), t.register(re, tn), t.register(se, aa), t.getRequired(Pe).registerDatasourceType(De, {
    answers: ["object", "string", "DataTable"],
    icon: "hub",
    connections: ["rest"],
    namespace: O,
    Model: ot,
    Store: Symbol.for(oe),
    Preview: Symbol.for(se),
    Settings: Symbol.for(re)
  }), ra(t);
}
function ya({ services: t }) {
  me = !1, J?.(), J = void 0, t.getRequired(Pe).unregisterDatasourceType(De), t.unregister(se), t.unregister(re), t.unregister(oe);
}
export {
  Ft as ACTION_CONTEXT,
  ae as CATALOG_PATH,
  Rt as CatalogHub,
  De as DATASOURCE_TYPE,
  fe as DatasourceDdsrTranslations,
  ye as DdsrStore,
  se as PREVIEW_SERVICE,
  ct as REGISTRY_URI,
  W as SERVICES_NS,
  re as SETTINGS_SERVICE,
  oe as STORE_FACTORY,
  Re as actionName,
  ha as activate,
  F as all,
  vt as buildRequest,
  Nt as catalogActionProvider,
  Dt as catalogActions,
  ne as className,
  gt as coerce,
  Ct as dataTable,
  ya as deactivate,
  d as get,
  Ne as hub,
  Et as implementationFilter,
  G as implementationKey,
  ke as invoke,
  B as list,
  pe as loadXmi,
  Te as operationCalls,
  $ as operationCallsVia,
  ut as readCatalog,
  bt as readImplementations,
  ma as readingCalls,
  Ce as readingCallsVia,
  be as servicesPackage,
  kt as summarize,
  te as text,
  z as valueKey,
  wt as viaCallBase
};
