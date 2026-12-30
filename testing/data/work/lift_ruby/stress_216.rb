def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
return
v1 = nil
v2 = 2
v24 = self
v21 = self
v9 = __invoke(1)
puts(v24, v21, v9)
