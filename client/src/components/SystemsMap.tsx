import { ArrowDownUp, Database, Network } from 'lucide-react';

export default function SystemsMap() {
  return (
    <figure
      className="systems-map"
      aria-label="Responsibilities across ERP, Tenderabl and the approved procurement portal"
    >
      <div className="systems-map-grid">
        <div className="systems-map-node">
          <Database size={27} strokeWidth={1.5} aria-hidden="true" />
          <h3>ERP</h3>
          <p>Master data, transactions, financial and inventory records.</p>
        </div>
        <div className="systems-map-exchange">
          <ArrowDownUp size={22} aria-hidden="true" />
          <span>
            Agreed
            <br />
            exchanges
          </span>
        </div>
        <div className="systems-map-node systems-map-tenderabl">
          <img src="/brand/tenderabl-symbol.svg" alt="" width="31" height="33" />
          <h3>Tenderabl</h3>
          <p>Internal workspaces, evidence, documents, decisions and approvals.</p>
        </div>
        <div className="systems-map-exchange">
          <ArrowDownUp size={22} aria-hidden="true" />
          <span>
            Authorised
            <br />
            handoffs
          </span>
        </div>
        <div className="systems-map-node">
          <Network size={27} strokeWidth={1.5} aria-hidden="true" />
          <h3>Procurement portal</h3>
          <p>Supplier participation, publication, submission and authorised opening.</p>
        </div>
      </div>
      <figcaption>
        Exchange directions and methods are defined for each operation. This illustration does not
        represent live connections or continuous synchronisation.
      </figcaption>
    </figure>
  );
}
