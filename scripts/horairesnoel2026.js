(function () {
    // =========================================================
    // 1. INITIALISATION DU CONTENEUR
    // =========================================================
    let host = document.getElementById('agglo-summer-host');

    if (!host) {
        host = document.createElement('div');
        host.id = 'agglo-summer-host';
        host.style.cssText = 'all:initial;display:block;font-family:inherit;';

        if (document.currentScript && document.currentScript.parentNode) {
            document.currentScript.parentNode.insertBefore(host, document.currentScript);
        } else {
            document.body.appendChild(host);
        }
    }

    host.innerHTML = '';

    // =========================================================
    // 2. INJECTION DES STYLES
    // =========================================================
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const fa = document.createElement('link');
        fa.rel = 'stylesheet';
        fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css';
        document.head.appendChild(fa);
    }

    const style = document.createElement('style');

    style.textContent = `
        #agglo-summer-host {
            --r: 8px; --r-sm: 5px;
            --pri: #4b5563; --pri-h: #374151;
            --acc: #efac2a; --acc-h: #d99318;
            --dark: #1f2937; --text: #374151; --muted: #6b7280;
            --light: #f9fafb; --border: #e5e7eb;
            --green: #059669; --green-bg: #ecfdf5; --green-bd: #a7f3d0;
            --red: #dc2626; --red-bg: #fef2f2; --red-bd: #fecaca;
            --orange: #d97706; --orange-bg: #fffbeb; --orange-bd: #fde68a;
            font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
            display: block;
            width: 100%;
        }

        #agglo-summer-host *,
        #agglo-summer-host *::before,
        #agglo-summer-host *::after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        #agglo-summer-host .w {
            width: 100%;
            padding: 0 16px 12px;
        }

        #agglo-summer-host .hd {
            margin-bottom: 14px;
        }

        #agglo-summer-host .hd h2 {
            font-size: 22px;
            font-weight: 700;
            color: var(--pri);
            line-height: 1.3;
        }

        #agglo-summer-host .hd h2 span {
            border-bottom: 3px solid var(--acc);
            padding-bottom: 4px;
        }

        /* GRILLE TEMPS RÉEL */
        #agglo-summer-host .now {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
            margin-bottom: 10px;
        }

        #agglo-summer-host .now-item {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 8px;
            background: #fff;
            border: 1px solid var(--border);
            border-radius: var(--r);
            padding: 12px;
            transition: border-color .2s, box-shadow .2s;
            cursor: pointer;
            min-width: 0;
        }

        #agglo-summer-host .now-item:hover {
            border-color: var(--acc);
            box-shadow: 0 2px 8px rgba(239,172,42,.15);
        }

        #agglo-summer-host .now-name {
            font-size: 13px;
            font-weight: 700;
            color: var(--dark);
            display: flex;
            align-items: center;
            gap: 6px;
        }

        #agglo-summer-host .now-name i {
            color: var(--acc);
            font-size: 12px;
        }

        #agglo-summer-host .now-r {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 8px;
            border-top: 1px dashed var(--border);
            padding-top: 8px;
        }

        #agglo-summer-host .now-t {
            font-size: 11px;
            font-weight: 600;
            color: var(--muted);
            line-height: 1.3;
        }

        #agglo-summer-host .st {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            font-size: 10px;
            font-weight: 700;
            padding: 2px 8px;
            border-radius: 20px;
            text-transform: uppercase;
            letter-spacing: .2px;
            white-space: nowrap;
            flex-shrink: 0;
        }

        #agglo-summer-host .st-o {
            background: var(--green-bg);
            color: var(--green);
            border: 1px solid var(--green-bd);
        }

        #agglo-summer-host .st-c {
            background: var(--red-bg);
            color: var(--red);
            border: 1px solid var(--red-bd);
        }

        #agglo-summer-host .st-y {
            background: var(--orange-bg);
            color: var(--orange);
            border: 1px solid var(--orange-bd);
        }

        #agglo-summer-host .dot {
            width: 5px;
            height: 5px;
            border-radius: 50%;
            display: block;
        }

        #agglo-summer-host .st-o .dot {
            background: var(--green);
            box-shadow: 0 0 0 0 rgba(5,150,105,.6);
            animation: pulse 2s infinite;
        }

        #agglo-summer-host .st-c .dot {
            background: var(--red);
        }

        #agglo-summer-host .st-y .dot {
            background: var(--orange);
        }

        @keyframes pulse {
            0%   { box-shadow: 0 0 0 0 rgba(5,150,105,.6); }
            70%  { box-shadow: 0 0 0 4px rgba(5,150,105,0); }
            100% { box-shadow: 0 0 0 0 rgba(5,150,105,.6); }
        }

        /* BANDEAU UNIQUE EN BAS */
        #agglo-summer-host .widget-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 14px;
            padding: 10px 12px 10px 14px;
            background: var(--light);
            border: 1px solid var(--border);
            border-radius: var(--r);
            font-size: 12px;
            color: var(--text);
            transition: border-color .2s, box-shadow .2s;
        }

        #agglo-summer-host .widget-footer.is-holiday {
            background: linear-gradient(90deg, #fffdf7 0%, #ffffff 70%);
            border-left: 3px solid var(--acc);
            cursor: pointer;
        }

        #agglo-summer-host .widget-footer.is-holiday:hover {
            border-color: var(--acc);
            box-shadow: 0 2px 8px rgba(239,172,42,.14);
        }

        #agglo-summer-host .hol-info {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 12.5px;
            color: var(--text);
            line-height: 1.4;
            min-width: 0;
        }

        #agglo-summer-host .hol-info strong {
            color: var(--dark);
            font-weight: 700;
        }

        #agglo-summer-host .hol-star {
            flex-shrink: 0;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            animation: star-twinkle 3.2s ease-in-out infinite;
        }

        #agglo-summer-host .hol-star .star-mini {
            transform-origin: 19px 6px;
            animation: star-mini-twinkle 2.4s ease-in-out infinite;
        }

        @keyframes star-twinkle {
            0%, 100% { transform: scale(1) rotate(0deg); opacity: .95; }
            50%      { transform: scale(1.08) rotate(8deg); opacity: 1; }
        }

        @keyframes star-mini-twinkle {
            0%, 100% { opacity: .35; transform: scale(.8); }
            50%      { opacity: 1; transform: scale(1.15); }
        }

        #agglo-summer-host .btn-more {
            background: none;
            border: none;
            color: var(--pri);
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            font-size: 11.5px;
            padding: 2px 4px;
            transition: color .2s;
            text-decoration: underline;
            white-space: nowrap;
            font-family: inherit;
        }

        #agglo-summer-host .btn-more:hover {
            color: var(--acc-h);
        }

        #agglo-summer-host .hol-cta {
            position: relative;
            overflow: hidden;
            background: var(--acc);
            color: #fff;
            border: none;
            font-size: 11.5px;
            font-weight: 700;
            padding: 6px 13px;
            border-radius: 999px;
            white-space: nowrap;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            cursor: pointer;
            font-family: inherit;
            flex-shrink: 0;
            transition: background .2s ease;
        }

        #agglo-summer-host .hol-cta::after {
            content: "";
            position: absolute;
            top: 0;
            left: -120%;
            width: 60%;
            height: 100%;
            background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.45) 50%, rgba(255,255,255,0) 100%);
            transform: skewX(-20deg);
            animation: cta-shimmer 4.2s ease-in-out infinite;
        }

        @keyframes cta-shimmer {
            0%, 60% { left: -120%; }
            100%    { left: 160%; }
        }

        #agglo-summer-host .widget-footer.is-holiday:hover .hol-cta,
        #agglo-summer-host .hol-cta:hover {
            background: var(--acc-h);
        }

        /* MODALE */
        #agglo-summer-host .ov {
            position: fixed;
            inset: 0;
            background: rgba(17,24,39,.55);
            backdrop-filter: blur(4px);
            z-index: 99999;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 16px;
            opacity: 0;
            transition: opacity .25s ease;
        }

        #agglo-summer-host .ov.on {
            display: flex;
            opacity: 1;
        }

        #agglo-summer-host .md {
            background: #fff;
            border-radius: var(--r);
            max-width: 980px;
            width: 100%;
            box-shadow: 0 20px 50px rgba(0,0,0,.18);
            overflow: hidden;
            max-height: 90vh;
            display: flex;
            flex-direction: column;
            transform: translateY(12px) scale(.98);
            transition: transform .25s cubic-bezier(.4,0,.2,1);
        }

        #agglo-summer-host .ov.on .md {
            transform: translateY(0) scale(1);
        }

        #agglo-summer-host .mh {
            background: var(--pri);
            padding: 14px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-shrink: 0;
        }

        #agglo-summer-host .mh h3 {
            font-size: 16px;
            font-weight: 700;
            color: #fff;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        #agglo-summer-host .mh h3 i {
            color: var(--acc);
            font-size: 15px;
        }

        #agglo-summer-host .mx {
            background: rgba(255,255,255,.15);
            border: none;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            color: #fff;
            font-size: 13px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background .2s;
            font-family: inherit;
        }

        #agglo-summer-host .mx:hover {
            background: rgba(255,255,255,.3);
        }

        /* ONGLETS MODALE */
        #agglo-summer-host .mtabs {
            display: flex;
            gap: 6px;
            padding: 10px 20px 0;
            background: var(--light);
            border-bottom: 1px solid var(--border);
            flex-shrink: 0;
            overflow-x: auto;
        }

        #agglo-summer-host .mtab {
            background: transparent;
            border: 1px solid transparent;
            border-bottom: none;
            padding: 9px 14px;
            font-size: 13px;
            font-weight: 600;
            color: var(--muted);
            cursor: pointer;
            border-radius: 6px 6px 0 0;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            white-space: nowrap;
            font-family: inherit;
            margin-bottom: -1px;
            transition: color .15s, background .15s;
        }

        #agglo-summer-host .mtab:hover {
            color: var(--dark);
            background: rgba(0,0,0,.03);
        }

        #agglo-summer-host .mtab.active {
            background: #fff;
            color: var(--dark);
            font-weight: 700;
            border-color: var(--border);
            border-bottom: 2px solid #fff;
            box-shadow: inset 0 2px 0 var(--acc);
        }

        #agglo-summer-host .mtab-badge {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: var(--acc);
        }

        #agglo-summer-host .mb {
            padding: 20px;
            overflow-y: auto;
            flex-grow: 1;
            -webkit-overflow-scrolling: touch;
        }

        #agglo-summer-host .mpanel {
            display: none;
        }

        #agglo-summer-host .mpanel.active {
            display: block;
        }

        /* TIMELINE HORIZONTALE */
        #agglo-summer-host .tl-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 12px;
        }

        #agglo-summer-host .tl-legend {
            display: flex;
            flex-wrap: wrap;
            gap: 10px 14px;
            font-size: 11.5px;
            color: var(--text);
        }

        #agglo-summer-host .tl-leg-item {
            display: inline-flex;
            align-items: center;
            gap: 5px;
        }

        #agglo-summer-host .tl-sw {
            width: 11px;
            height: 11px;
            border-radius: 3px;
            display: inline-block;
        }

        #agglo-summer-host .sw-o { background: var(--green-bg); border: 1px solid var(--green-bd); }
        #agglo-summer-host .sw-y { background: var(--orange-bg); border: 1px solid var(--acc); }
        #agglo-summer-host .sw-c { background: var(--red-bg); border: 1px solid var(--red-bd); }
        #agglo-summer-host .sw-w { background: #f3f4f6; border: 1px solid #d1d5db; }

        #agglo-summer-host .tl-hint {
            display: none;
            font-size: 11px;
            color: var(--muted);
            align-items: center;
            gap: 5px;
        }

        #agglo-summer-host .tl-wrap {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            border: 1px solid var(--border);
            border-radius: var(--r);
            background: #fff;
            margin-bottom: 14px;
        }

        #agglo-summer-host table.tl-table {
            width: 100%;
            min-width: 900px;
            table-layout: fixed;
            border-collapse: collapse;
            margin-bottom: 0;
            border: none;
        }

        #agglo-summer-host .tl-table th,
        #agglo-summer-host .tl-table td {
            border: 1px solid var(--border);
            padding: 6px 3px;
            text-align: center;
            vertical-align: middle;
            font-size: 11px;
            line-height: 1.25;
        }

        #agglo-summer-host .tl-table thead tr:first-child th {
            background: var(--pri);
            color: #fff;
            font-size: 10.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: .4px;
            padding: 6px 4px;
        }

        #agglo-summer-host .tl-table thead tr:nth-child(2) th {
            background: #f3f4f6;
            color: var(--dark);
            font-size: 10.5px;
            font-weight: 700;
            padding: 6px 2px;
        }

        #agglo-summer-host .tl-table th.tl-we {
            background: #e5e7eb !important;
            color: var(--muted) !important;
        }

        #agglo-summer-host .tl-table .tl-sticky {
            position: sticky;
            left: 0;
            z-index: 2;
            text-align: left !important;
            padding: 8px 12px !important;
            background: #fff;
            border-right: 2px solid #d1d5db;
            font-weight: 700;
            color: var(--dark);
            font-size: 12.5px !important;
        }

        #agglo-summer-host .tl-table thead th.tl-sticky {
            background: var(--pri) !important;
            color: #fff !important;
            z-index: 3;
            font-size: 11px !important;
        }

        #agglo-summer-host .tl-table thead tr:nth-child(2) th.tl-sticky {
            background: #f3f4f6 !important;
            color: var(--dark) !important;
        }

        #agglo-summer-host .tl-sub {
            display: block;
            font-weight: 400;
            font-size: 10px;
            color: var(--muted);
            margin-top: 2px;
        }

        /* CELLULES D'ÉTAT TIMELINE */
        #agglo-summer-host td.c-open {
            background: var(--green-bg) !important;
            color: #065f46;
            font-weight: 600;
        }

        #agglo-summer-host td.c-early {
            background: var(--orange-bg) !important;
            color: #92400e;
            font-weight: 700;
        }

        #agglo-summer-host td.c-closed {
            background: var(--red-bg) !important;
            color: #991b1b;
            font-weight: 600;
        }

        #agglo-summer-host td.c-weekly {
            background: #f3f4f6 !important;
            color: var(--muted);
        }

        #agglo-summer-host .tl-pill {
            display: inline-block;
            font-size: 9.5px;
            font-weight: 700;
            padding: 2px 5px;
            border-radius: 4px;
            margin-top: 3px;
        }

        #agglo-summer-host .tl-pill-early {
            background: #fde68a;
            color: #78350f;
        }

        #agglo-summer-host .tl-pill-ret {
            background: var(--acc);
            color: #fff;
            display: block;
            margin-top: 4px;
        }

        /* ENCADRÉ BOÎTES DE RETOUR MODALE */
        #agglo-summer-host .ret-box {
            background: #fffcf2;
            border: 1px solid #f0cf7b;
            border-left: 4px solid var(--acc);
            border-radius: var(--r-sm);
            padding: 12px 14px;
            font-size: 12.5px;
            color: var(--dark);
        }

        #agglo-summer-host .ret-title {
            font-weight: 700;
            margin-bottom: 6px;
            display: flex;
            align-items: center;
            gap: 7px;
            color: #7c5200;
        }

        #agglo-summer-host .ret-title i {
            color: var(--acc-h);
        }

        #agglo-summer-host .ret-text p {
            font-size: 12.5px;
            line-height: 1.5;
            color: var(--text);
            margin-bottom: 4px;
        }

        #agglo-summer-host .ret-text p:last-child {
            margin-bottom: 0;
        }

        #agglo-summer-host .ret-text strong {
            color: var(--dark);
            font-weight: 700;
        }

        /* TABLEAUX CLASSIQUES MODALE */
        #agglo-summer-host .ms {
            font-size: 15px;
            font-weight: 700;
            color: var(--dark);
            margin: 18px 0 12px;
            padding-bottom: 6px;
            border-bottom: 2px solid var(--acc);
            display: flex;
            align-items: center;
            gap: 8px;
        }

        #agglo-summer-host .ms:first-child {
            margin-top: 0;
        }

        #agglo-summer-host .ms i {
            color: var(--acc);
            font-size: 14px;
        }

        #agglo-summer-host .ms.warm {
            border-bottom-color: var(--orange);
        }

        #agglo-summer-host .ms.warm i {
            color: var(--orange);
        }

        #agglo-summer-host .tw {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            margin: 0 -2px;
            padding: 0 2px;
        }

        #agglo-summer-host .std-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 16px;
            min-width: 520px;
            border: 1px solid var(--border);
        }

        #agglo-summer-host .std-table th {
            background: var(--pri);
            color: #fff;
            font-weight: 700;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: .5px;
            padding: 10px 12px;
            text-align: left;
            border: 1px solid var(--pri);
        }

        #agglo-summer-host .std-table td {
            padding: 10px 12px;
            font-size: 13px;
            color: var(--text);
            text-align: left;
            border: 1px solid var(--border);
            line-height: 1.45;
            vertical-align: top;
        }

        #agglo-summer-host .std-table tbody tr:nth-child(even) td {
            background: var(--light);
        }

        #agglo-summer-host .std-table tbody tr:hover td {
            background: var(--orange-bg);
        }

        #agglo-summer-host .std-table td strong {
            font-weight: 700;
            color: var(--dark);
            font-size: 13px;
        }

        #agglo-summer-host .std-table td:first-child strong {
            white-space: nowrap;
        }

        #agglo-summer-host .bc {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            background: var(--orange);
            color: #fff;
            font-weight: 700;
            font-size: 10px;
            padding: 3px 9px;
            border-radius: 4px;
            text-transform: uppercase;
            white-space: nowrap;
        }

        #agglo-summer-host .ft {
            font-size: 12px;
            color: var(--muted);
            margin-top: 6px;
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 10px 12px;
            background: var(--light);
            border-radius: var(--r-sm);
            border: 1px solid var(--border);
        }

        #agglo-summer-host .ft i {
            color: var(--acc);
            font-size: 11px;
        }

        #agglo-summer-host .fp-banner-td {
            background: #fffbeb;
            border: 1px solid var(--orange-bd);
            padding: 12px 16px;
            border-radius: var(--r-sm);
            margin-top: 10px;
            margin-bottom: 8px;
        }

        #agglo-summer-host .fp-banner-title {
            font-weight: 700;
            color: #92400e;
            font-size: 12px;
            margin-bottom: 6px;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        #agglo-summer-host .fp-banner-title i {
            color: var(--orange);
        }

        #agglo-summer-host .fp-banner-list {
            margin: 0;
            padding-left: 18px;
            font-size: 11.5px;
            color: #78350f;
            line-height: 1.5;
        }

        #agglo-summer-host .fp-banner-list li {
            margin-bottom: 3px;
        }

        #agglo-summer-host .fp-banner-list li:last-child {
            margin-bottom: 0;
        }

        #agglo-summer-host .fp-banner-list a {
            color: #92400e;
            font-weight: 700;
            text-decoration: underline;
        }

        /* RESPONSIVE */
        @media (max-width: 992px) {
            #agglo-summer-host .now {
                grid-template-columns: repeat(2, 1fr);
            }
            #agglo-summer-host .tl-hint {
                display: inline-flex;
            }
        }

        @media (max-width: 768px) {
            #agglo-summer-host .widget-footer {
                flex-direction: column;
                align-items: stretch;
                gap: 10px;
                padding: 10px 12px;
            }
            #agglo-summer-host .hol-cta {
                align-self: flex-end;
            }
        }

        @media (max-width: 600px) {
            #agglo-summer-host .now {
                grid-template-columns: 1fr;
                gap: 8px;
            }
            #agglo-summer-host .w {
                padding: 0 10px 8px;
            }
            #agglo-summer-host .hd {
                margin-bottom: 10px;
            }
            #agglo-summer-host .hd h2 {
                font-size: 19px;
            }
            #agglo-summer-host .ov {
                padding: 0;
                align-items: flex-end;
            }
            #agglo-summer-host .md {
                max-height: 92vh;
                border-radius: var(--r) var(--r) 0 0;
                transform: translateY(100%);
            }
            #agglo-summer-host .mh {
                padding: 12px 14px;
            }
            #agglo-summer-host .mh h3 {
                font-size: 14px;
            }
            #agglo-summer-host .mtabs {
                padding: 8px 12px 0;
            }
            #agglo-summer-host .mtab {
                padding: 8px 10px;
                font-size: 12px;
            }
            #agglo-summer-host .mb {
                padding: 14px 12px 24px;
            }
            #agglo-summer-host .std-table {
                min-width: 420px;
            }
            #agglo-summer-host .tl-table col.col-lib {
                width: 112px !important;
            }
            #agglo-summer-host .tl-table .tl-sticky {
                padding: 6px 8px !important;
                font-size: 11.5px !important;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            #agglo-summer-host .hol-star,
            #agglo-summer-host .hol-star .star-mini,
            #agglo-summer-host .hol-cta::after,
            #agglo-summer-host .st-o .dot {
                animation: none !important;
            }
        }
    `;

    host.appendChild(style);

    // =========================================================
    // 3. HTML DU WIDGET
    // =========================================================
    const nowInit = new Date();
    const showHolidayBanner = nowInit < new Date(2027, 0, 7);

    const widgetHTML = document.createElement('div');
    widgetHTML.className = 'w';

    widgetHTML.innerHTML = `
        <div class="hd">
            <h2><span>Horaires</span></h2>
        </div>

        <div class="now">
            <div class="now-item" data-open-modal="regular">
                <span class="now-name">
                    <i class="fa fa-book"></i> Abbé-Grégoire
                </span>
                <div class="now-r">
                    <span class="now-t" data-t="ag">...</span>
                    <span class="st st-c" data-l="ag">
                        <span class="dot"></span>
                        <span data-x="ag">...</span>
                    </span>
                </div>
            </div>

            <div class="now-item" data-open-modal="regular">
                <span class="now-name">
                    <i class="fa fa-bookmark"></i> Maurice-Genevoix
                </span>
                <div class="now-r">
                    <span class="now-t" data-t="mg">...</span>
                    <span class="st st-c" data-l="mg">
                        <span class="dot"></span>
                        <span data-x="mg">...</span>
                    </span>
                </div>
            </div>

            <div class="now-item" data-open-modal="regular">
                <span class="now-name">
                    <i class="fa fa-sun-o"></i> Rose-Valland
                </span>
                <div class="now-r">
                    <span class="now-t" data-t="vz">...</span>
                    <span class="st st-c" data-l="vz">
                        <span class="dot"></span>
                        <span data-x="vz">...</span>
                    </span>
                </div>
            </div>

            <div class="now-item" data-open-modal="regular">
                <span class="now-name">
                    <i class="fa fa-archive"></i> Fonds Patrimonial
                </span>
                <div class="now-r">
                    <span class="now-t" data-t="fp">...</span>
                    <span class="st st-c" data-l="fp">
                        <span class="dot"></span>
                        <span data-x="fp">...</span>
                    </span>
                </div>
            </div>
        </div>

        <div class="widget-footer ${showHolidayBanner ? 'is-holiday' : ''}" ${showHolidayBanner ? 'id="hol-bar"' : ''}>
            ${showHolidayBanner ? `
            <div class="hol-info">
                <span class="hol-star" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18">
                        <path d="M12 2 L14.1 9.9 L22 12 L14.1 14.1 L12 22 L9.9 14.1 L2 12 L9.9 9.9 Z" fill="#efac2a"/>
                        <path class="star-mini" d="M19 3 L19.8 5.2 L22 6 L19.8 6.8 L19 9 L18.2 6.8 L16 6 L18.2 5.2 Z" fill="#d99318"/>
                    </svg>
                </span>
                <span>
    <strong>Fêtes de fin d'année :</strong> consultez le calendrier pour connaître les jours de fermeture, ainsi que les fermetures anticipées des 24 et 31 décembre.
Durant cette période, les boîtes de retour seront inaccessibles : vous avez jusqu'au 5 janvier pour rendre vos emprunts (6 janvier à la médiathèque Rose-Valland).
</span>
            </div>
            <button class="hol-cta" id="jo-hol" type="button">
                Calendrier &amp; infos <i class="fa fa-calendar"></i>
            </button>
            ` : `
            <button class="btn-more" id="jo" type="button">
                Voir tous les horaires <i class="fa fa-chevron-right"></i>
            </button>
            `}
        </div>
    `;

    host.appendChild(widgetHTML);

    // =========================================================
    // 4. MODALE AVEC ONGLETS & TIMELINE HORIZONTALE
    // =========================================================
    const overlayHTML = document.createElement('div');
    overlayHTML.className = 'ov';

    overlayHTML.innerHTML = `
        <div class="md">
            <div class="mh">
                <h3>
                    <i class="fa fa-calendar"></i>
                    Horaires &amp; fermetures des bibliothèques
                </h3>
                <button class="mx" id="jc" type="button" aria-label="Fermer">
                    <i class="fa fa-times"></i>
                </button>
            </div>

            <div class="mtabs" role="tablist">
                <button class="mtab active" data-tab="holiday" type="button" role="tab">
                    <span class="mtab-badge"></span>
                    Fin d'année (24 déc. – 6 janv.)
                </button>
                <button class="mtab" data-tab="regular" type="button" role="tab">
                    <i class="fa fa-clock-o"></i>
                    Horaires habituels
                </button>
                <button class="mtab" data-tab="summer" type="button" role="tab">
                    <i class="fa fa-sun-o"></i>
                    Été (23 juin – 29 août)
                </button>
            </div>

            <div class="mb">

                <!-- ONGLET 1 : TIMELINE FIN D'ANNÉE -->
                <div class="mpanel active" data-panel="holiday">
                    <div class="tl-head">
                        <div class="tl-legend">
                            <span class="tl-leg-item"><span class="tl-sw sw-o"></span> Ouvert</span>
                            <span class="tl-leg-item"><span class="tl-sw sw-y"></span> Fermeture anticipée</span>
                            <span class="tl-leg-item"><span class="tl-sw sw-c"></span> Fermé (fêtes)</span>
                            <span class="tl-leg-item"><span class="tl-sw sw-w"></span> Fermé (jour habituel)</span>
                        </div>
                        <span class="tl-hint">
                            <i class="fa fa-arrows-h"></i> Faire glisser horizontalement
                        </span>
                    </div>

                    <div class="tl-wrap">
                        <table class="tl-table">
                            <colgroup>
                                <col class="col-lib" style="width: 140px;">
                                <col span="14" style="width: 55px;">
                            </colgroup>
                            <thead>
                                <tr>
                                    <th class="tl-sticky">Bibliothèque</th>
                                    <th colspan="8">Décembre 2026</th>
                                    <th colspan="6">Janvier 2027</th>
                                </tr>
                                <tr>
                                    <th class="tl-sticky">Jours</th>
                                    <th>Jeu<br>24</th>
                                    <th class="tl-we">Ven<br>25</th>
                                    <th class="tl-we">Sam<br>26</th>
                                    <th class="tl-we">Dim<br>27</th>
                                    <th class="tl-we">Lun<br>28</th>
                                    <th>Mar<br>29</th>
                                    <th>Mer<br>30</th>
                                    <th>Jeu<br>31</th>
                                    <th class="tl-we">Ven<br>1</th>
                                    <th class="tl-we">Sam<br>2</th>
                                    <th class="tl-we">Dim<br>3</th>
                                    <th class="tl-we">Lun<br>4</th>
                                    <th>Mar<br>5</th>
                                    <th>Mer<br>6</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="tl-sticky">
                                        Abbé-Grégoire
                                        <span class="tl-sub">Blois centre</span>
                                    </td>
                                    <td class="c-early">
                                        13h–17h30
                                        <span class="tl-pill tl-pill-early">17h30</span>
                                    </td>
                                    <td class="c-closed" colspan="4">
                                        Fermée
                                        <span class="tl-sub">25–26 déc. + dim./lun.</span>
                                    </td>
                                    <td class="c-open">13h–18h30</td>
                                    <td class="c-open">10h–18h30</td>
                                    <td class="c-early">
                                        13h–17h30
                                        <span class="tl-pill tl-pill-early">17h30</span>
                                    </td>
                                    <td class="c-closed" colspan="4">
                                        Fermée
                                        <span class="tl-sub">1er–2 janv. + dim./lun.</span>
                                    </td>
                                    <td class="c-open">
                                        13h–18h30
                                        <span class="tl-pill tl-pill-ret">Retour max</span>
                                    </td>
                                    <td class="c-open">10h–18h30</td>
                                </tr>

                                <tr>
                                    <td class="tl-sticky">
                                        Maurice-Genevoix
                                        <span class="tl-sub">Blois nord</span>
                                    </td>
                                    <td class="c-early">
                                        15h–17h00
                                        <span class="tl-pill tl-pill-early">17h00</span>
                                    </td>
                                    <td class="c-closed" colspan="11">
                                        Fermée en continu du 25 décembre 2026 au 4 janvier 2027 inclus
                                    </td>
                                    <td class="c-open">
                                        15h–18h00
                                        <span class="tl-pill tl-pill-ret">Retour max</span>
                                    </td>
                                    <td class="c-open">
                                        10h–13h<br>14h–18h
                                    </td>
                                </tr>

                                <tr>
                                    <td class="tl-sticky">
                                        Rose-Valland
                                        <span class="tl-sub">Veuzain-sur-Loire</span>
                                    </td>
                                    <td class="c-early">
                                        15h–17h30
                                        <span class="tl-pill tl-pill-early">17h30</span>
                                    </td>
                                    <td class="c-closed" colspan="11">
                                        Fermée en continu du 25 décembre 2026 au 4 janvier 2027 inclus
                                    </td>
                                    <td class="c-weekly">Fermée<br>(mardi)</td>
                                    <td class="c-open">
                                        10h–13h<br>14h–18h30
                                        <span class="tl-pill tl-pill-ret">Retour max</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="ret-box">
                        <div class="ret-title">
                            <i class="fa fa-inbox"></i>
                            Les boîtes de retour seront inaccessibles pendant les fermetures.
                        </div>
                        <div class="ret-text">
                            <p>Les documents à rendre pendant cette période sont attendus au plus tard le <strong>mardi 5 janvier</strong> à la bibliothèque Abbé-Grégoire et médiathèque Maurice-Genevoix.</p>
                            <p>Le <strong>mercredi 6 janvier</strong> à la médiathèque Rose-Valland (fermée le mardi).</p>
                        </div>
                    </div>
                </div>

                <!-- ONGLET 2 : HORAIRES HABITUELS -->
                <div class="mpanel" data-panel="regular">
                    <div class="ms">
                        <i class="fa fa-calendar-o"></i>
                        Horaires habituels
                    </div>

                    <div class="tw">
                        <table class="std-table">
                            <thead>
                                <tr>
                                    <th>Structure</th>
                                    <th>Mardi</th>
                                    <th>Mercredi</th>
                                    <th>Jeudi</th>
                                    <th>Vendredi</th>
                                    <th>Samedi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Abbé-Grégoire</strong></td>
                                    <td>13h – 18h30</td>
                                    <td>10h – 18h30</td>
                                    <td>13h – 18h30</td>
                                    <td>13h – 18h30</td>
                                    <td>10h – 18h00</td>
                                </tr>
                                <tr>
                                    <td><strong>Maurice-Genevoix</strong></td>
                                    <td>15h – 18h00</td>
                                    <td>10h – 13h / 14h – 18h</td>
                                    <td>15h – 18h00</td>
                                    <td>15h – 18h00</td>
                                    <td>10h – 13h / 14h – 18h</td>
                                </tr>
                                <tr>
                                    <td><strong>Rose-Valland</strong></td>
                                    <td>Fermé</td>
                                    <td>10h – 13h / 14h – 18h30</td>
                                    <td>15h – 18h30</td>
                                    <td>15h – 18h30</td>
                                    <td>10h – 13h / 14h – 18h</td>
                                </tr>
                                <tr>
                                    <td>
                                        <strong>Fonds patrimonial</strong>
                                        <div style="font-size: 11px; color: var(--muted); font-weight: normal; margin-top: 3px;">
                                            Consultation sur rendez-vous
                                        </div>
                                    </td>
                                    <td>Fermé</td>
                                    <td>10h – 13h / 14h – 18h</td>
                                    <td>13h – 16h</td>
                                    <td>14h – 18h</td>
                                    <td>Fermé</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="ft">
                        <i class="fa fa-info-circle"></i>
                        Fermé le dimanche, le lundi et les jours fériés.
                    </div>

                    <div class="fp-banner-td">
                        <div class="fp-banner-title">
                            <i class="fa fa-info-circle"></i>
                            Modalités de consultation du Fonds patrimonial :
                        </div>
                        <ul class="fp-banner-list">
                            <li>Sur rendez-vous uniquement.</li>
                            <li>
                                Les demandes doivent être transmises à
                                <a href="mailto:bibliotheques@agglopolys.fr">bibliotheques@agglopolys.fr</a>
                                au moins 24h avant le rendez-vous.
                            </li>
                            <li>Seuls les documents préalablement identifiés par le demandeur seront communiqués.</li>
                        </ul>
                    </div>
                </div>

                <!-- ONGLET 3 : HORAIRES D'ÉTÉ -->
                <div class="mpanel" data-panel="summer">
                    <div class="ms warm">
                        <i class="fa fa-sun-o"></i>
                        Horaires d'été (23 juin – 29 août)
                    </div>

                    <div class="tw">
                        <table class="std-table">
                            <thead>
                                <tr>
                                    <th>Structure</th>
                                    <th>Horaires</th>
                                    <th>Fermeture annuelle</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Abbé-Grégoire</strong></td>
                                    <td>Mardi au samedi<br>10h – 15h30</td>
                                    <td><span class="bc"><i class="fa fa-lock"></i> Fermé</span> 11/08 – 15/08</td>
                                </tr>
                                <tr>
                                    <td><strong>Maurice-Genevoix</strong></td>
                                    <td>Mardi au samedi<br>10h – 12h30 / 13h30 – 15h30</td>
                                    <td><span class="bc"><i class="fa fa-lock"></i> Fermé</span> 15/08 – 22/08</td>
                                </tr>
                                <tr>
                                    <td><strong>Rose-Valland</strong></td>
                                    <td>Mercredi au samedi<br>10h – 13h00</td>
                                    <td><span class="bc"><i class="fa fa-lock"></i> Fermé</span> 11/08 – 22/08</td>
                                </tr>
                                <tr>
                                    <td><strong>Fonds patrimonial</strong></td>
                                    <td>Mercredi au vendredi<br>10h – 13h</td>
                                    <td><span class="bc"><i class="fa fa-lock"></i> Fermé</span> 11/08 – 14/08</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    `;

    host.appendChild(overlayHTML);

    // =========================================================
    // 5. LOGIQUE DE LA MODALE & ONGLETS
    // =========================================================
    const q = (sel) => host.querySelector(sel);
    const qa = (sel) => host.querySelectorAll(sel);
    const overlay = q('.ov');

    const switchTab = (tabName) => {
        qa('.mtab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tabName));
        qa('.mpanel').forEach((p) => p.classList.toggle('active', p.dataset.panel === tabName));
    };

    qa('.mtab').forEach((tab) => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    const openModal = (tabName) => {
        switchTab(tabName || 'regular');
        overlay.classList.add('on');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        overlay.classList.remove('on');
        document.body.style.overflow = '';
    };

    if (q('#hol-bar')) {
        q('#hol-bar').addEventListener('click', (e) => {
            e.preventDefault();
            openModal('holiday');
        });
    }

    if (q('#jo')) {
        q('#jo').addEventListener('click', (e) => {
            e.preventDefault();
            openModal('regular');
        });
    }

    q('#jc').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeModal();
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('on')) closeModal();
    });

    qa('[data-open-modal]').forEach((el) => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(el.getAttribute('data-open-modal') || 'regular');
        });
    });

    // =========================================================
    // 6. CALCUL DES DATES & HORAIRES SPÉCIAUX
    // =========================================================
    const currentYear = new Date().getFullYear();

    const summerStart = new Date(currentYear, 5, 23);
    const summerEnd = new Date(currentYear, 7, 29);
    const summerStartFP = new Date(currentYear, 5, 24);
    const summerEndFP = new Date(currentYear, 7, 28);

    const closures = {
        ag: { start: new Date(currentYear, 7, 11), end: new Date(currentYear, 7, 15) },
        mg: { start: new Date(currentYear, 7, 18), end: new Date(currentYear, 7, 22) },
        vz: { start: new Date(currentYear, 7, 11), end: new Date(currentYear, 7, 22) },
        fp: { start: new Date(currentYear, 7, 11), end: new Date(currentYear, 7, 14) }
    };

    const exceptionalClosures = {
        vz: {
            start: new Date(currentYear, 6, 8),
            end: new Date(currentYear, 6, 11),
            reason: "En raison des fortes chaleurs"
        }
    };

    const holidayOverrides = {
        '2026-12-24': {
            ag: [{ s: 13, e: 17.5 }],
            mg: [{ s: 15, e: 17 }],
            vz: [{ s: 15, e: 17.5 }]
        },
        '2026-12-25': { ag: null, mg: null, vz: null },
        '2026-12-26': { ag: null, mg: null, vz: null },
        '2026-12-27': { ag: null, mg: null, vz: null },
        '2026-12-28': { ag: null, mg: null, vz: null },
        '2026-12-29': { mg: null, vz: null },
        '2026-12-30': { mg: null, vz: null },
        '2026-12-31': {
            ag: [{ s: 13, e: 17.5 }],
            mg: null,
            vz: null
        },
        '2027-01-01': { ag: null, mg: null, vz: null },
        '2027-01-02': { ag: null, mg: null, vz: null },
        '2027-01-03': { ag: null, mg: null, vz: null },
        '2027-01-04': { ag: null, mg: null, vz: null }
    };

    const publicHolidays = [
        { month: 0, day: 1, name: "Jour de l'An" },
        { month: 4, day: 1, name: "Fête du Travail" },
        { month: 4, day: 8, name: "Victoire 1945" },
        { month: 6, day: 14, name: "Fête nationale" },
        { month: 7, day: 15, name: "Assomption" },
        { month: 10, day: 1, name: "Toussaint" },
        { month: 10, day: 11, name: "Armistice" },
        { month: 11, day: 25, name: "Noël" }
    ];

    const regularHours = {
        ag: {
            0: null, 1: null,
            2: [{ s: 13, e: 18.5 }],
            3: [{ s: 10, e: 18.5 }],
            4: [{ s: 13, e: 18.5 }],
            5: [{ s: 13, e: 18.5 }],
            6: [{ s: 10, e: 18 }]
        },
        mg: {
            0: null, 1: null,
            2: [{ s: 15, e: 18 }],
            3: [{ s: 10, e: 13 }, { s: 14, e: 18 }],
            4: [{ s: 15, e: 18 }],
            5: [{ s: 15, e: 18 }],
            6: [{ s: 10, e: 13 }, { s: 14, e: 18 }]
        },
        vz: {
            0: null, 1: null, 2: null,
            3: [{ s: 10, e: 13 }, { s: 14, e: 18.5 }],
            4: [{ s: 15, e: 18.5 }],
            5: [{ s: 15, e: 18.5 }],
            6: [{ s: 10, e: 13 }, { s: 14, e: 18 }]
        },
        fp: {
            0: null, 1: null, 2: null,
            3: [{ s: 10, e: 13 }, { s: 14, e: 18 }],
            4: [{ s: 13, e: 16 }],
            5: [{ s: 14, e: 18 }],
            6: null
        }
    };

    const summerHours = {
        ag: {
            0: null, 1: null,
            2: [{ s: 10, e: 15.5 }], 3: [{ s: 10, e: 15.5 }],
            4: [{ s: 10, e: 15.5 }], 5: [{ s: 10, e: 15.5 }], 6: [{ s: 10, e: 15.5 }]
        },
        mg: {
            0: null, 1: null,
            2: [{ s: 10, e: 12.5 }, { s: 13.5, e: 15.5 }],
            3: [{ s: 10, e: 12.5 }, { s: 13.5, e: 15.5 }],
            4: [{ s: 10, e: 12.5 }, { s: 13.5, e: 15.5 }],
            5: [{ s: 10, e: 12.5 }, { s: 13.5, e: 15.5 }],
            6: [{ s: 10, e: 12.5 }, { s: 13.5, e: 15.5 }]
        },
        vz: {
            0: null, 1: null, 2: null,
            3: [{ s: 10, e: 13 }], 4: [{ s: 10, e: 13 }],
            5: [{ s: 10, e: 13 }], 6: [{ s: 10, e: 13 }]
        },
        fp: {
            0: null, 1: null, 2: null,
            3: [{ s: 10, e: 13 }], 4: [{ s: 10, e: 13 }], 5: [{ s: 10, e: 13 }], 6: null
        }
    };

    // =========================================================
    // 7. UTILITAIRES & STATUT TEMPS RÉEL
    // =========================================================
    const formatHour = (h) => {
        const hours = Math.floor(h);
        const minutes = Math.round((h - hours) * 60);
        return `${String(hours).padStart(2, '0')}h${String(minutes).padStart(2, '0')}`;
    };

    const formatDateKey = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    };

    const isOpenNow = (slots, currentTime) => {
        if (!slots) return false;
        return slots.some(slot => currentTime >= slot.s && currentTime < slot.e);
    };

    const isBetweenDates = (date, start, end) => {
        const s = new Date(start).setHours(0, 0, 0, 0);
        const e = new Date(end).setHours(23, 59, 59, 999);
        const t = date.getTime();
        return t >= s && t <= e;
    };

    const getPublicHoliday = (date) => {
        const month = date.getMonth();
        const day = date.getDate();
        return publicHolidays.find(h => h.month === month && h.day === day);
    };

    const updateStatus = () => {
        const now = new Date();
        const dayOfWeek = now.getDay();
        const dateKey = formatDateKey(now);
        const currentTime = now.getHours() + now.getMinutes() / 60;

        const isSummer = isBetweenDates(now, summerStart, summerEnd);
        const isSummerFP = isBetweenDates(now, summerStartFP, summerEndFP);
        const publicHoliday = getPublicHoliday(now);
        const dayOverride = holidayOverrides[dateKey];

        ['ag', 'mg', 'vz', 'fp'].forEach((lib) => {
            const timeEl = q(`[data-t="${lib}"]`);
            const statusEl = q(`[data-l="${lib}"]`);
            const labelEl = q(`[data-x="${lib}"]`);
            if (!timeEl || !statusEl || !labelEl) return;

            const isSummerActive = lib === 'fp' ? isSummerFP : isSummer;

            if (dayOverride && Object.prototype.hasOwnProperty.call(dayOverride, lib)) {
                const slots = dayOverride[lib];
                const open = isOpenNow(slots, currentTime);
                timeEl.textContent = slots ? slots.map(s => `${formatHour(s.s)}–${formatHour(s.e)}`).join(' / ') : 'Fermé';
                statusEl.className = open ? 'st st-o' : 'st st-c';
                labelEl.textContent = open ? 'Ouvert' : 'Fermé';
                return;
            }

            if (publicHoliday) {
                timeEl.textContent = 'Fermé';
                statusEl.className = 'st st-c';
                labelEl.textContent = 'Fermé';
                return;
            }

            if (exceptionalClosures[lib] && isBetweenDates(now, exceptionalClosures[lib].start, exceptionalClosures[lib].end)) {
                timeEl.textContent = exceptionalClosures[lib].reason || 'Fermé';
                statusEl.className = 'st st-c';
                labelEl.textContent = 'Fermé';
                return;
            }

            if (isSummerActive && closures[lib] && isBetweenDates(now, closures[lib].start, closures[lib].end)) {
                timeEl.textContent = 'Fermé';
                statusEl.className = 'st st-c';
                labelEl.textContent = 'Fermé';
                return;
            }

            const hoursTable = isSummerActive ? summerHours[lib] : regularHours[lib];
            const slots = hoursTable[dayOfWeek];
            const open = isOpenNow(slots, currentTime);

            timeEl.textContent = slots ? slots.map(s => `${formatHour(s.s)}–${formatHour(s.e)}`).join(' / ') : 'Fermé';
            statusEl.className = open ? 'st st-o' : 'st st-c';
            labelEl.textContent = open ? 'Ouvert' : 'Fermé';
        });
    };

    updateStatus();
    setInterval(updateStatus, 30000);
})();
