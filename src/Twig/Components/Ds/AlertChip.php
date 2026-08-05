<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:AlertChip',
    template: 'ds/AlertChip/AlertChip.html.twig',
)]
final class AlertChip
{
    /**
     * @var 'danger'|'warning'|'info'|'neutral'
     */
    public string $severity = 'neutral';

    public ?string $icon = null;

    public ?string $iconBadge = null;

    public ?string $image = null;

    public string $details = '';

    public string $href = '#';

    public ?string $linkAction = null;

    public string $label = '';

    /**
     * @var list<string>
     */
    public array $items = [];
}
