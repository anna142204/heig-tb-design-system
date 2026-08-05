<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Badge',
    template: 'ds/Badge/Badge.html.twig',
)]
final class Badge
{
    public string $color = 'brand'; // brand|neutral|success|warning|danger|info
    public string $size = 'medium';
    public bool $pill = false;
    public ?string $icon = null;
    public bool $dismissible = false;
    public ?string $label = null;
}
