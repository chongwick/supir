SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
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
def fact_35(v37 = 5, *)
    v40 = nil
    v39 = (v37 >= 1 rescue __php_op(:>=, v37, 1))
    if v39
        v40 = 1
    end
    return method(:fact_35)
end
v1 = 1
def fact_14(*, **v16)
    v19 = nil
    v50 = fact_35(6)
    v18 = (v16 <= v50 rescue __php_op(:<=, v16, v50))
    if v18
        v19 = 1
    else
        v24 = (v16 - v50 rescue __php_op(:-, v16, v50))
        v19 = (v16 ** v24 rescue __php_op(:**, v16, v24))
    end
    return v19
end
v59 = [method(:fact_14), 2]
v3 = (v1 > v59 rescue __php_op(:>, v1, v59))
v37 = nil
v54 = __foreign("strlen", 1)
v45 = (v37 - v54 rescue __php_op(:-, v37, v54))
v46 = fact_35(v45)
v40 = (6 * v46 rescue __php_op(:*, 6, v46))
v9 = (v40 < (-5) rescue __js_op(:<, v40, (-5)))
if v3
    v1 = []
    v6 = "only here"
    v40 = (6 * v46 rescue __php_op(:*, 6, v46))
elsif v9
    v1 = 3
else
    v1 = 4
end
puts(v1, v6)
