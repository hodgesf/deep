// nav.js — injects a top navigation bar into every page that includes this script.
// Self-contained so it works on GitHub Pages from a static deploy.
(function () {
  function getCurrentPage() {
    var p = location.pathname.split('/').pop();
    if (!p || p === '') return 'index.html';
    return p;
  }

  var sections = [
    { href: 'candidate_space.html',        label: '§1'  },
    { href: 'attention.html',              label: '§2'  },
    { href: 'pathway_supervision.html',    label: '§3'  },
    { href: 'counterfactual.html',         label: '§4'  },
    { href: 'environments.html',           label: '§5'  },
    { href: 'explanation_invariance.html', label: '§6'  },
    { href: 'vrex.html',                   label: '§7'  },
    { href: 'strict_bottleneck.html',      label: '§8'  },
    { href: 'identifiability.html',        label: '§9'  },
    { href: 'six_loss.html',               label: '§10' }
  ];

  var primary = [
    { href: 'index.html',    label: 'home'     },
    { href: 'todo.html',     label: 'todo'     },
    { href: 'pipeline.html', label: 'pipeline' }
  ];

  function buildNav() {
    var current = getCurrentPage();
    var html = '<nav class="topnav"><div class="container">';
    html += '<a href="index.html" class="topnav-brand">proposal &middot; explainer</a>';
    html += '<div class="topnav-links">';

    primary.forEach(function (item) {
      var cls = item.href === current ? ' class="active"' : '';
      html += '<a href="' + item.href + '"' + cls + '>' + item.label + '</a>';
    });
    html += '<span class="topnav-sep"></span>';
    sections.forEach(function (item) {
      var cls = item.href === current ? ' class="active"' : '';
      html += '<a href="' + item.href + '"' + cls + '>' + item.label + '</a>';
    });

    html += '</div></div></nav>';
    return html;
  }

  function inject() {
    if (!document.body) return;
    document.body.insertAdjacentHTML('afterbegin', buildNav());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
