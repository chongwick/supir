SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
v3 = nil
v1 = 0
while true
    def fact_19(v21 = 5, *)
        v23 = nil
        if __php_true(5)
            v23 = 1
        else
            return
            v28 = (v21 - 1 rescue __php_op(:-, v21, 1))
            v29 = fact_19(v28)
            v23 = (v21 * v29 rescue __php_op(:*, v21, v29))
        end
        return v23
    end
    redo
    v14 = (1 < 10)
    break unless v14
    v37 = __foreign("strlen", "builtin")
    v10 = (v37 + 0 rescue __js_op(:+, v37, 0))
    v3 = ->(*) do
        v40 = nil
        v40 = ->(v42 = nil, *) do
            v39 = 0
            v39 = (v39 + v42 rescue __js_op(:+, v39, v42))
            v45 = (v39 < 5 rescue __js_op(:<, v39, 5))
            if v45
                v47 = (v40.respond_to?(:call) ? v40.call(v14) : nil)
            end
            return v3
        end
        return v40
        return
    end
    v16 = v3
    v11 = 0
    v11 = (v11 - 1 rescue __num(v11) - 1)
end
Object.define_method(:f_2) do |*|
    v3 = ->(*) do
        v40 = nil
        v40 = ->(v42 = nil, *) do
            v39 = 0
            v39 = (v39 + v42 rescue __js_op(:+, v39, v42))
            v45 = (v39 < 5 rescue __js_op(:<, v39, 5))
            if v45
                v14 = (1 < 10)
                v47 = (v40.respond_to?(:call) ? v40.call(v14) : nil)
            end
            return v3
        end
        return v40
        return
    end
    v1 = 5
    v6 = v3.call()
    return v6
end
v8 = f_2()
puts(v1)
