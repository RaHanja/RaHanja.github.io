<template>
  <div class="win" aria-label="Extrait de code Laravel">
    <div class="win-bar"><span></span><span></span><span></span><em>app/Jobs/SendEInvoice.php</em></div>
    <pre><span class="k">class</span> <span class="t">SendEInvoice</span> <span class="k">implements</span> <span class="t">ShouldQueue</span>
{
    <span class="k">use</span> <span class="t">Dispatchable</span>, <span class="t">Queueable</span>;

    <span class="k">public</span> <span class="k">int</span> $tries = <span class="f">3</span>;

    <span class="k">public function</span> <span class="f">handle</span>(<span class="t">InvoiceGateway</span> $gateway): <span class="k">void</span>
    {
        $invoice = <span class="t">Invoice</span>::<span class="f">with</span>(<span class="s">'lines'</span>)
            -&gt;<span class="f">findOrFail</span>($this-&gt;invoiceId);

        $gateway-&gt;<span class="f">submit</span>($invoice);
        <span class="t">InvoiceSent</span>::<span class="f">dispatch</span>($invoice);
    }
}
<span class="c">// Horizon · Redis · e-invoicing</span></pre>
  </div>
</template>
