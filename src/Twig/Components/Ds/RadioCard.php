<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:RadioCard',
    template: 'ds/RadioCard/RadioCard.html.twig',
)]
final class RadioCard
{
    public string $label = 'Label';
    public ?string $icon = null;
    public string $iconColor = 'brand';
    public ?string $id = null;
    public ?string $name = null;
    public ?string $value = null;
    public string|bool $checked = false;
    public string|bool $disabled = false;
}
