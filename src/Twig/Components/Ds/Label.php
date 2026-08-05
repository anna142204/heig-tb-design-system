<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Label',
    template: 'ds/_primitives/Label/Label.html.twig',
)]
final class Label
{
    public ?string $for = null;
    public ?string $text = null;
    public string|bool $required = false;
    public ?string $helpText = null;
}
