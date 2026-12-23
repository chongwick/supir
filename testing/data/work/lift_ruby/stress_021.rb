def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v1 = 0
Object.define_method(:f_2) do |*|
    v3 = nil
    return
    v3 = ->(*) do
        return
        v20 = nil
        for v22 in __values(v20)
            v16 = [v1]
            v24 = (v16 == v16)
            if v24
                return
                return
                for v19 in __values(v20)
                    v20 = nil
                    puts(v3, 1)
                    v29 = nil
                    brk_21 = true
                    break
                end
                if brk_21
                    brk_21 = false
                    break
                end
            end
            v22 = (v29 + v20 rescue __php_op(:+, v29, v20))
        end
        return v22
    end
    v1 = 5
    v6 = (v1.respond_to?(:call) ? v1.call() : nil)
    return v6
end
v8 = f_2()
v20 = nil
puts(v20)
