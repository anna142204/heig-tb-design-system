<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:AlertPill',
    template: 'ds/AlertPill/AlertPill.html.twig',
)]
final class AlertPill
{
    public string $color = 'info';
    public string $badge = 'New';
    public string $label = 'Message d\'alerte';
}
