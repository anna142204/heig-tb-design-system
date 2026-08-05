<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Input',
    template: 'ds/Input/Input.html.twig',
)]
final class Input
{
    public string $type = 'text';
    public string $size = 'medium';
    public string $state = 'primary';
    public ?string $label = null;
    public ?string $labelHelpText = null;
    public ?string $helperText = null;
    public string $placeholder = '';
    public ?string $iconLeft = null;
    public ?string $id = null;
    public ?string $name = null;
    public ?string $value = null;
    public string|bool $required = false;
    public string|bool $disabled = false;
    /**
     * LiveComponent's `data-model` binding (e.g. "debounce(300)|search"). Named
     * differently from "data-model"/"dataModel" on purpose: those two keys are
     * intercepted by Symfony UX's DataModelPropsSubscriber on every component
     * mount and parsed as a parent/child component-model binding instead of
     * being left as a plain HTML attribute — see PreMountEvent listener in
     * vendor/symfony/ux-live-component/src/EventListener/DataModelPropsSubscriber.php.
     */
    public ?string $liveModel = null;
}
